export const WAVE_RADIUS = 56;

export const RING_SCALES = [1, 0.8, 0.6, 0.4, 0.2] as const;

/**
 * Wave centers inside one tile, in units of WAVE_RADIUS, ordered back to
 * front. Each wave is painted over the ones above it, which is what produces
 * the overlapping scales of the seigaiha pattern.
 */
export const WAVE_CENTERS = [
  [1, -0.5],
  [0, 0],
  [2, 0],
  [1, 0.5],
  [0, 1],
  [2, 1],
  [1, 1.5],
] as const;
