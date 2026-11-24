import type { ScoreReading } from '@/types/rating';

/**
 * Lighthouse scores for the production build, measured locally.
 * Regenerate with `pnpm measure`.
 */
export const lighthouseReport = {
  measuredOn: '2026-11-23',
  profile: 'Lighthouse desktop, local production build',
  scores: [
    {
      id: 'performance',
      label: 'Performance',
      value: 100,
      unit: '',
      higherIsBetter: true,
      thresholds: { good: 10, needsImprovement: 50 },
    },
    {
      id: 'accessibility',
      label: 'Accessibility',
      value: 100,
      unit: '',
      higherIsBetter: true,
      thresholds: { good: 10, needsImprovement: 50 },
    },
    {
      id: 'best-practices',
      label: 'Best practices',
      value: 100,
      unit: '',
      higherIsBetter: true,
      thresholds: { good: 10, needsImprovement: 50 },
    },
    {
      id: 'seo',
      label: 'SEO',
      value: 100,
      unit: '',
      higherIsBetter: true,
      thresholds: { good: 10, needsImprovement: 50 },
    },
  ],
} as const satisfies {
  readonly measuredOn: string;
  readonly profile: string;
  readonly scores: readonly ScoreReading[];
};
