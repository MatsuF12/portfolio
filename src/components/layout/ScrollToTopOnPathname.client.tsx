'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Full loads and same layout swaps (e.g. /pt-br → /es) must start at the top. */
export function ScrollToTopOnPathname() {
  const pathname = usePathname();

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}