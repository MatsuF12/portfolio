import { describe, expect, it } from 'vitest';
import { rate, ratingAlong, RATING_COLOR } from '@/lib/rating';

describe('rate', () => {
  it('returns good when lower values are better and the value is within the good band', () => {
    expect(rate(80, RATE_THRESHOLDS, false)).toBe('good');
  });

  it('returns needs-improvement in the middle band for lower-is-better metrics', () => {
    expect(rate(200, RATE_THRESHOLDS, false)).toBe('needs-improvement');
  });

  it('returns poor above the needs-improvement band when lower is better', () => {
    expect(rate(400, RATE_THRESHOLDS, false)).toBe('poor');
  });

  it('inverts the scale when higher values are better', () => {
    expect(rate(95, RATE_THRESHOLDS, true)).toBe('good');
    expect(rate(-250, RATE_THRESHOLDS, true)).toBe('poor');
  });
});

describe('ratingAlong', () => {
  it('walks through poor and fair before settling on the final rating', () => {
    expect(ratingAlong(0.1, 'good')).toBe('poor');
    expect(ratingAlong(0.5, 'good')).toBe('needs-improvement');
    expect(ratingAlong(0.9, 'good')).toBe('good');
  });
});

describe('RATING_COLOR', () => {
  it('maps every rating to a text utility class', () => {
    expect(RATING_COLOR.good).toBe('text-good');
    expect(RATING_COLOR['needs-improvement']).toBe('text-fair');
    expect(RATING_COLOR.poor).toBe('text-poor');
  });
});

const RATE_THRESHOLDS = { good: 100, needsImprovement: 300 };
