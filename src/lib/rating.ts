import type { Rating, RatingThresholds } from '@/types/rating';

export const RATING_COLOR = {
  good: 'text-good',
  'needs-improvement': 'text-fair',
  poor: 'text-poor',
} as const satisfies Record<Rating, string>;

export function rate(
  value: number,
  thresholds: RatingThresholds,
  higherIsBetter: boolean,
): Rating {
  const compared = higherIsBetter ? 100 - value : value;

  if (compared <= thresholds.good) return 'good';
  if (compared <= thresholds.needsImprovement) return 'needs-improvement';
  return 'poor';
}

export function ratingAlong(progress: number, finalRating: Rating): Rating {
  if (progress < 0.34) return 'poor';
  if (progress < 0.67) return 'needs-improvement';
  return finalRating;
}
