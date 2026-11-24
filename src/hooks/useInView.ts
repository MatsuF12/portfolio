'use client';

import { useEffect, useState, type RefObject } from 'react';

interface InViewOptions {
  
  readonly once?: boolean;
  
  readonly threshold?: number;
}

export function useInView(
  ref: RefObject<Element | null>,
  { once = true, threshold = 0.4 }: InViewOptions = {},
): boolean {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, once, threshold]);

  return isInView;
}
