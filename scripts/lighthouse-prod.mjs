/**
 * Lighthouse on production for the continuous-improvement agent.
 *
 * Measures https://matsuf.dev (or AUDIT_BASE_URL) on desktop and mobile
 * and prints the scores. Exits non-zero when a category falls below its
 * threshold, so the agent cycle can treat it as a finding. Unlike
 * measure-lighthouse.mjs it never rewrites site content.
 *
 * Usage:
 *   AUDIT_BASE_URL=https://matsuf.dev pnpm audit:lighthouse-prod
 */
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

const BASE = (process.env.AUDIT_BASE_URL ?? 'https://matsuf.dev').replace(
  /\/$/,
  '',
);

const THRESHOLDS = {
  performance: 90,
  accessibility: 95,
  'best-practices': 95,
  seo: 95,
};

function runLighthouse(url, preset) {
  const outPath = `/tmp/portfolio-lighthouse-${preset}.json`;
  const run = spawnSync(
    'npx',
    [
      '-y',
      'lighthouse',
      url,
      `--preset=${preset}`,
      '--quiet',
      '--chrome-flags=--headless=new --no-sandbox',
      '--output=json',
      `--output-path=${outPath}`,
    ],
    { stdio: 'inherit', cwd: tmpdir() },
  );
  if (run.status !== 0) process.exit(run.status ?? 1);
  return { preset, report: JSON.parse(readFileSync(outPath, 'utf8')) };
}

async function main() {
  let failed = false;
  for (const preset of ['desktop', 'mobile']) {
    const { report } = runLighthouse(`${BASE}/`, preset);
    console.log(`\nLighthouse ${preset} (${BASE}/):`);
    for (const [id, min] of Object.entries(THRESHOLDS)) {
      const score = Math.round(report.categories[id].score * 100);
      const ok = score >= min;
      if (!ok) failed = true;
      console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${id}: ${score} (min ${min})`);
    }
  }
  if (failed) {
    console.error('Lighthouse below threshold.');
    process.exit(1);
  }
  console.log('Lighthouse passed.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
