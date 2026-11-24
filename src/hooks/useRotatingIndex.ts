'use client';

import { useEffect, useState } from 'react';

export function useRotatingIndex(
  count: number,
  intervalMs: number,
  active: boolean,
): number {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active || count < 2) return;

    const timer = setInterval(
      () => setIndex((current) => (current + 1) % count),
      intervalMs,
    );

    return () => clearInterval(timer);
  }, [count, intervalMs, active]);

  return index;
}
