import type { WebVitalName } from '@/hooks/useWebVitals';

const UNITLESS: readonly WebVitalName[] = ['CLS'];

export function formatWebVital(name: WebVitalName, value: number): string {
  if (UNITLESS.includes(name)) {
    return value.toFixed(3);
  }

  return value < 1000
    ? `${Math.round(value)} ms`
    : `${(value / 1000).toFixed(2)} s`;
}
