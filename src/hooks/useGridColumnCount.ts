'use client';

import { useEffect, useState } from 'react';

/** Matches Tailwind `md` for the performance metric grids. */
const MD_MIN_WIDTH = 768;

/**
 * Column count for a responsive grid (`grid-cols-{narrow}` / `md:grid-cols-{wide}`).
 */
export function useGridColumnCount(narrow: number, wide: number): number {
  const [columns, setColumns] = useState(narrow);

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${MD_MIN_WIDTH}px)`);
    const sync = () => setColumns(query.matches ? wide : narrow);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [narrow, wide]);

  return columns;
}
