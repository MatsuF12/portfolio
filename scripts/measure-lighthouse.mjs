/**
 * Measures the production build and rewrites src/content/lighthouse.ts.
 * Usage: start `pnpm start` on port 3200, then run `pnpm measure`.
 */
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

const URL = 'http://localhost:3200/';
const OUTPUT = 'src/content/lighthouse.ts';
const CATEGORIES = [
  ['performance', 'Performance'],
  ['accessibility', 'Accessibility'],
  ['best-practices', 'Best practices'],
  ['seo', 'SEO'],
];

const run = spawnSync(
  'npx',
  [
    '-y',
    'lighthouse',
    URL,
    '--preset=desktop',
    '--quiet',
    '--chrome-flags=--headless=new --no-sandbox',
    '--output=json',
    '--output-path=/tmp/portfolio-lighthouse.json',
  ],
  // Chrome leaves its profile folder in the working directory on WSL, so it
  // runs from the temp folder and never inside the repository.
  { stdio: 'inherit', cwd: tmpdir() },
);

if (run.status !== 0) {
  process.exit(run.status ?? 1);
}

const report = await import('/tmp/portfolio-lighthouse.json', {
  with: { type: 'json' },
});
const scores = CATEGORIES.map(([id, label]) => {
  const score = Math.round(report.default.categories[id].score * 100);
  return { id, label, value: score };
});

const today = new Date().toISOString().slice(0, 10);
const lines = scores
  .map(
    ({ id, label, value }) => `    {
      id: '${id}',
      label: '${label}',
      value: ${value},
      unit: '',
      higherIsBetter: true,
      thresholds: { good: 10, needsImprovement: 50 },
    },`,
  )
  .join('\n');

writeFileSync(
  OUTPUT,
  `import type { ScoreReading } from '@/types/rating';

/**
 * Lighthouse scores for the production build, measured locally.
 * Regenerate with \`pnpm measure\`.
 */
export const lighthouseReport = {
  measuredOn: '${today}',
  profile: 'Lighthouse desktop, local production build',
  scores: [
${lines}
  ],
} as const satisfies {
  readonly measuredOn: string;
  readonly profile: string;
  readonly scores: readonly ScoreReading[];
};
`,
);

console.log(
  `Wrote ${OUTPUT}: ${scores.map(({ label, value }) => `${label} ${value}`).join(', ')}`,
);
