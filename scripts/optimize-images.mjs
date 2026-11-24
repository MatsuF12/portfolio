/**
 * Build-time WebP masters from `public/images/sources/**` and benchmark codecs.
 *
 * Usage: `pnpm images:optimize`
 * Output: optimized files in `public/about/`, `public/experience/`, and
 * `scripts/output/image-benchmark.md`.
 */
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const REPORT = path.join(ROOT, 'scripts/output/image-benchmark.md');

/** Matches `--surface` so letterbox bands disappear inside the Experience frame. */
const EXPERIENCE_SURFACE = { r: 17, g: 26, b: 44 };

const JOBS = [
  {
    id: 'fabio-portrait',
    source: 'public/images/sources/about/fabio-matsumoto.jpg',
    out: 'public/about/fabio-matsumoto.webp',
    maxWidth: 800,
    aspect: 4 / 5,
    position: 'top',
    quality: 66,
  },
  {
    id: 'stefanini',
    source: null,
    inPlace: 'public/experience/stefanini.webp',
    maxWidth: 1200,
    aspect: 8 / 5,
    position: 'top',
    quality: 70,
  },
  {
    id: 'alume',
    source: null,
    inPlace: 'public/experience/alume.webp',
    maxWidth: 1200,
    aspect: 8 / 5,
    position: 'top',
    quality: 70,
  },
  {
    id: 'serasa-experian',
    source: null,
    inPlace: 'public/experience/serasa-experian.webp',
    maxWidth: 1200,
    aspect: 8 / 5,
    position: 'top',
    quality: 70,
  },
  {
    id: 'workana',
    source: 'public/images/sources/experience/workana.jpg',
    out: 'public/experience/workana.webp',
    maxWidth: 1200,
    aspect: 8 / 5,
    fit: 'letterbox',
    padRatio: 0.12,
    letterboxBackground: EXPERIENCE_SURFACE,
    quality: 70,
  },
  {
    id: 'james-tip',
    source: 'public/images/sources/experience/james-tip.jpg',
    out: 'public/experience/james-tip.webp',
    maxWidth: 1200,
    aspect: 8 / 5,
    fit: 'letterbox',
    padRatio: 0.12,
    letterboxBackground: EXPERIENCE_SURFACE,
    quality: 70,
  },
];

async function encodeWebp(buffer, quality) {
  return sharp(buffer).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
}

async function encodeAvif(buffer, quality) {
  return sharp(buffer).avif({ quality, effort: 6 }).toBuffer();
}

async function fitCover(buffer, maxWidth, aspect, position) {
  const height = Math.round(maxWidth / aspect);
  return sharp(buffer)
    .resize(maxWidth, height, {
      fit: 'cover',
      position,
      withoutEnlargement: true,
    })
    .toBuffer();
}

/** Fit the full mock inside the frame with even padding (AI heroes with rounded UI). */
async function fitLetterbox(
  buffer,
  maxWidth,
  aspect,
  padRatio,
  background,
) {
  const height = Math.round(maxWidth / aspect);
  const padX = Math.round(maxWidth * padRatio);
  const padY = Math.round(height * padRatio);
  const innerW = maxWidth - padX * 2;
  const innerH = height - padY * 2;
  const embedded = await sharp(buffer)
    .resize(innerW, innerH, {
      fit: 'inside',
      withoutEnlargement: false,
    })
    .toBuffer();
  const { width: w, height: h } = await sharp(embedded).metadata();
  const left = Math.round((maxWidth - w) / 2);
  const top = Math.round((height - h) / 2);
  return sharp({
    create: {
      width: maxWidth,
      height,
      channels: 3,
      background,
    },
  })
    .composite([{ input: embedded, left, top }])
    .toBuffer();
}

async function benchmarkPortrait(sourcePath) {
  const input = await readFile(sourcePath);
  const fitted = await fitCover(input, 800, 4 / 5, 'top');
  const rows = [];

  const add = (tool, format, quality, buffer) => {
    rows.push({
      tool,
      format,
      quality,
      bytes: buffer.length,
      kb: (buffer.length / 1024).toFixed(1),
    });
  };

  add('source', 'jpeg', '—', input);
  add('sharp', 'webp', 80, await encodeWebp(fitted, 80));
  add('sharp', 'webp', 70, await encodeWebp(fitted, 70));
  add('sharp', 'webp', 66, await encodeWebp(fitted, 66));
  add('sharp', 'webp', 60, await encodeWebp(fitted, 60));
  add('sharp', 'webp', 50, await encodeWebp(fitted, 50));
  add('sharp', 'avif', 55, await encodeAvif(fitted, 55));
  add('sharp', 'avif', 45, await encodeAvif(fitted, 45));
  add('sharp', 'avif', 40, await encodeAvif(fitted, 40));

  rows.sort((a, b) => a.bytes - b.bytes);
  return { rows, fitted, winner: rows[0] };
}

async function processJob(job) {
  const sourceRel = job.source ?? job.inPlace;
  const sourcePath = path.join(ROOT, sourceRel);
  const input = await readFile(sourcePath);
  const fitted =
    job.fit === 'letterbox'
      ? await fitLetterbox(
          input,
          job.maxWidth,
          job.aspect,
          job.padRatio ?? 0.08,
          job.letterboxBackground ?? { r: 17, g: 26, b: 44 },
        )
      : await fitCover(input, job.maxWidth, job.aspect, job.position);
  const out = await encodeWebp(fitted, job.quality);
  const outPath = path.join(ROOT, job.out ?? job.inPlace);
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, out);
  const before = (await stat(sourcePath)).size;
  return {
    id: job.id,
    out: job.out ?? job.inPlace,
    beforeKb: (before / 1024).toFixed(1),
    afterKb: (out.length / 1024).toFixed(1),
  };
}

function markdownReport({ benchmark, processed }) {
  const lines = [
    '# Image optimization benchmark',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    '## Portrait source (800×1000 cover, `top`)',
    '',
    '| Rank | Tool | Format | Quality | Size |',
    '| ---: | ---- | ------ | ------- | ---- |',
  ];
  benchmark.rows.forEach((row, index) => {
    lines.push(
      `| ${index + 1} | ${row.tool} | ${row.format} | ${row.quality} | ${row.kb} KiB |`,
    );
  });
  lines.push(
    '',
    `**Smallest file in this run:** ${benchmark.winner.tool} ${benchmark.winner.format} q=${benchmark.winner.quality} (${benchmark.winner.kb} KiB).`,
    '',
    '**Production choice:** keep **WebP master** in `public/` (sharp q=66) for editing; **Next.js Image** serves **AVIF/WebP** on the wire at request width (best of both: small repo + smaller CDN responses).',
    '',
    '## Processed assets',
    '',
    '| Asset | Before | After (WebP master) |',
    '| ----- | ------: | ------------------: |',
    ...processed.map(
      (p) => `| ${p.id} | ${p.beforeKb} KiB | ${p.afterKb} KiB |`,
    ),
    '',
  );
  return lines.join('\n');
}

async function main() {
  const portraitSource = path.join(
    ROOT,
    'public/images/sources/about/fabio-matsumoto.jpg',
  );
  const benchmark = await benchmarkPortrait(portraitSource);

  const processed = [];
  for (const job of JOBS) {
    processed.push(await processJob(job));
  }

  await mkdir(path.dirname(REPORT), { recursive: true });
  await writeFile(REPORT, markdownReport({ benchmark, processed }), 'utf8');
  console.log(`Wrote ${REPORT}`);
  console.log(
    `Portrait benchmark winner: ${benchmark.winner.tool} ${benchmark.winner.format} q=${benchmark.winner.quality} (${benchmark.winner.kb} KiB)`,
  );
  for (const p of processed) {
    console.log(`${p.id}: ${p.beforeKb} → ${p.afterKb} KiB → ${p.out}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});