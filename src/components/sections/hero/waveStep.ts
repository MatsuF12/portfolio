import type { CSSProperties } from 'react';

/** Position of an element in the wave that follows the hero headline. */
export function waveStep(step: number): CSSProperties {
  return { '--wave-step': step } as CSSProperties;
}
