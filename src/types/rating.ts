export type Rating = 'good' | 'needs-improvement' | 'poor';

export interface RatingThresholds {
  
  readonly good: number;
  
  readonly needsImprovement: number;
}

export interface ScoreReading {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly unit: string;
  
  readonly higherIsBetter: boolean;
  readonly thresholds: RatingThresholds;
}
