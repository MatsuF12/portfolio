'use client';

import { useEffect, useState, type RefObject } from 'react';

interface InViewOptions {
  /** Stay true after the first entry. Turn off to follow the element. */
  readonly once?: boolean;
  /** Share of the element that has to be visible. */
  readonly threshold?: number;
}

/** Whether `ref` is in the viewport, or has been when `once` is on. */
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
