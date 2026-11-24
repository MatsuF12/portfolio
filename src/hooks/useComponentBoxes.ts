'use client';

import { useEffect, useState, type RefObject } from 'react';

export interface ComponentBox {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface ComponentBoxes {
  readonly width: number;
  readonly height: number;
  readonly boxes: readonly ComponentBox[];
}

const EMPTY: ComponentBoxes = { width: 0, height: 0, boxes: [] };
const SELECTOR = '[data-component]';

/**
 * Measures every element tagged with `data-component` that overlaps the
 * region, in coordinates relative to it. Re-measures when the region resizes
 * and when an animation inside it ends.
 */
export function useComponentBoxes(
  regionRef: RefObject<HTMLElement | null>,
): ComponentBoxes {
  const [measured, setMeasured] = useState<ComponentBoxes>(EMPTY);

  useEffect(() => {
    const region = regionRef.current;
    if (!region) return;

    const measure = () => {
      const frame = region.getBoundingClientRect();
      const boxes = [...document.querySelectorAll<HTMLElement>(SELECTOR)]
        .map((element) => ({
          name: element.dataset.component ?? '',
          rect: element.getBoundingClientRect(),
        }))
        .filter(({ rect }) => rect.top < frame.bottom && rect.width > 0)
        .map(({ name, rect }) => ({
          name,
          x: rect.left - frame.left,
          y: rect.top - frame.top,
          width: rect.width,
          height: rect.height,
        }));

      setMeasured({ width: frame.width, height: frame.height, boxes });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(region);
    void document.fonts.ready.then(measure);
    // Entrance animations move elements, so measure again once each settles.
    region.addEventListener('animationend', measure);

    return () => {
      observer.disconnect();
      region.removeEventListener('animationend', measure);
    };
  }, [regionRef]);

  return measured;
}
