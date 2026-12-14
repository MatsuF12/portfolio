/**
 * Builds `public/og/social.jpg` (1200×630) for Open Graph / WhatsApp previews.
 * WhatsApp uses a square crop from the left of the image; the portrait is anchored there.
 *
 * Usage: `pnpm images:og`
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'public/og/social.jpg');
const PORTRAIT = path.join(
  ROOT,
  'public/images/sources/about/fabio-matsumoto.jpg',
);

const W = 1200;
const H = 630;
const THUMB = 630;
const SURFACE = { r: 17, g: 26, b: 44 };

function brandingSvg() {
  const padX = 40;
  return Buffer.from(`<svg width="570" height="630" xmlns="http://www.w3.org/2000/svg">
  <text x="${padX}" y="268" fill="#ece7da" font-family="system-ui, -apple-system, sans-serif" font-size="96" font-weight="700" letter-spacing="-0.03em">Matsu</text>
  <text x="${padX}" y="338" fill="#c5cad6" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="500">Full Stack · frontend-heavy</text>
  <text x="${padX}" y="398" fill="#b8c0d0" font-family="ui-monospace, monospace" font-size="32" font-weight="500">matsuf.dev</text>
</svg>`);
}

async function main() {
  const portrait = await sharp(PORTRAIT)
    .resize(THUMB, THUMB, { fit: 'cover', position: 'centre' })
    .toBuffer();

  const canvas = await sharp({
    create: { width: W, height: H, channels: 3, background: SURFACE },
  })
    .jpeg()
    .toBuffer();

  const composed = await sharp(canvas)
    .composite([
      { input: portrait, left: 0, top: 0 },
      { input: brandingSvg(), left: THUMB, top: 0 },
    ])
    .jpeg({ quality: 90, mozjpeg: true, progressive: true })
    .toBuffer();

  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, composed);

  const { width, height, size } = await sharp(composed).metadata();
  console.log(
    `Wrote ${OUT} (${width}×${height}, ${(size / 1024).toFixed(1)} KiB)`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
