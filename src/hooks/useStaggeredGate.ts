'use client';

import { useEffect, useState } from 'react';

/**
 * True once `active` has been true for at least `delayMs`. Resets when `active`
 * becomes false, so vitals can count stagger from scroll-in even when a metric
 * (for example INP) reports later.
 */
export function useStaggeredGate(active: boolean, delayMs: number): boolean {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!active) return;

    if (delayMs <= 0) {
      const frame = requestAnimationFrame(() => setOpen(true));
      return () => {
        cancelAnimationFrame(frame);
        setOpen(false);
      };
    }

    const timer = window.setTimeout(() => setOpen(true), delayMs);
    return () => {
      window.clearTimeout(timer);
      setOpen(false);
    };
  }, [active, delayMs]);

  return active && open;
}
