'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollToTopOnPathname() {
  const pathname = usePathname();

  useEffect(() => {
    // A hash means the navigation targets a section (e.g. /#about from
    // /skills): leave the scroll alone so the browser/Next can land on it.
    if (window.location.hash) {
      return;
    }
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
