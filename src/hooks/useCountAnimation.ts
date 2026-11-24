'use client';

import { useEffect, useState } from 'react';

const DURATION_MS = 1400;

/** Delay between sibling counters in the performance section grids. */
export const SCORE_GRID_STAGGER_MS = 350;

/**
 * Stagger delay for grid items read row by row, left to right. Each row
 * finishes its horizontal sequence before the next row starts.
 */
export function gridStaggerDelayMs(
  index: number,
  columns: number,
  itemOffset = 0,
): number {
  const row = Math.floor(index / columns);
  const col = index % columns;
  return (itemOffset + row * columns + col) * SCORE_GRID_STAGGER_MS;
}

function easeOut(progress: number): number {
  return 1 - (1 - progress) ** 3;
}

/**
 * Animates from `origin` to `target` once `active` becomes true, optionally
 * after `delayMs`. Returns the current value and the progress from 0 to 1.
 * Reduced motion jumps straight to the target.
 */
export function useCountAnimation(
  origin: number,
  target: number,
  active: boolean,
  delayMs = 0,
): { value: number; progress: number } {
  const [state, setState] = useState({ value: origin, progress: 0 });

  useEffect(() => {
    if (!active) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let delayTimer = 0;
    let frame = 0;

    const run = () => {
      if (reduceMotion) {
        frame = requestAnimationFrame(() => {
          setState({ value: target, progress: 1 });
        });
        return;
      }

      const startedAt = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / DURATION_MS);
        setState({
          value: origin + (target - origin) * easeOut(progress),
          progress,
        });
        if (progress < 1) frame = requestAnimationFrame(step);
      };

      frame = requestAnimationFrame(step);
    };

    delayTimer = window.setTimeout(run, delayMs);

    return () => {
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(frame);
    };
  }, [active, delayMs, origin, target]);

  return state;
}
