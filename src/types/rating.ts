export type Rating = 'good' | 'needs-improvement' | 'poor';

export interface RatingThresholds {
  /** At or below this value the result is good. */
  readonly good: number;
  /** At or below this value the result needs improvement. Above it, poor. */
  readonly needsImprovement: number;
}

export interface ScoreReading {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly unit: string;
  /** Higher numbers are the better outcome, as with a Lighthouse score. */
  readonly higherIsBetter: boolean;
  readonly thresholds: RatingThresholds;
}
