'use client';

import { useEffect, useState } from 'react';

const DURATION_MS = 1400;

function easeOut(progress: number): number {
  return 1 - (1 - progress) ** 3;
}

/**
 * Animates from `origin` to `target` once `active` becomes true. Returns the
 * current value and the progress from 0 to 1. Reduced motion jumps straight
 * to the target.
 */
export function useCountAnimation(
  origin: number,
  target: number,
  active: boolean,
): { value: number; progress: number } {
  const [state, setState] = useState({ value: origin, progress: 0 });

  useEffect(() => {
    if (!active) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduceMotion) {
      const frame = requestAnimationFrame(() => {
        setState({ value: target, progress: 1 });
      });
      return () => cancelAnimationFrame(frame);
    }

    const startedAt = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / DURATION_MS);
      setState({
        value: origin + (target - origin) * easeOut(progress),
        progress,
      });
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [active, origin, target]);

  return state;
}
