'use client';

import { useEffect, useState } from 'react';

const HERO_SELECTOR = '#main > section:first-of-type';

/**
 * Reports whether the hero has scrolled out of view, so the header can trade
 * its transparent look for a solid background.
 */
export function useHeaderSolid(): boolean {
  const [isSolid, setIsSolid] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(HERO_SELECTOR);
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSolid(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return isSolid;
}
