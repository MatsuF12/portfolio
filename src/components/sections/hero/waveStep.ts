import type { CSSProperties } from 'react';

export function waveStep(step: number): CSSProperties {
  return { '--wave-step': step } as CSSProperties;
}
