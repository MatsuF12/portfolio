import { describe, expect, it } from 'vitest';
import { formatWebVital } from '@/lib/formatWebVital';

describe('formatWebVital', () => {
  it('formats CLS with three decimal places and no unit suffix', () => {
    expect(formatWebVital('CLS', 0.048)).toBe('0.048');
  });

  it('formats sub-second timings in milliseconds', () => {
    expect(formatWebVital('LCP', 820)).toBe('820 ms');
  });

  it('formats multi-second timings in seconds with two decimals', () => {
    expect(formatWebVital('TTFB', 1500)).toBe('1.50 s');
  });
});
