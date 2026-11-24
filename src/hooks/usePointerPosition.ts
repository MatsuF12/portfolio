'use client';

import { useEffect, type RefObject } from 'react';

/**
 * Tracks the pointer over `areaRef` and writes its position, relative to the
 * area, into `--pointer-x` / `--pointer-y` on `targetRef`. It also records
 * what the pointer is over in `data-lens`: `medium` over empty space, `large`
 * over text or a tagged component, `hidden` over clickables marked to retract
 * the lens or other controls. CSS
 * variables and attributes mean moving the mouse never re-renders.
 */
export function usePointerPosition(
  areaRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  retractingRef?: RefObject<boolean>,
): void {
  useEffect(() => {
    const area = areaRef.current;
    const target = targetRef.current;
    const canTrack =
      window.matchMedia(FINE_POINTER).matches &&
      !window.matchMedia(REDUCED_MOTION).matches;

    if (!area || !target || !canTrack) return;

    let frame = 0;

    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      const x = event.clientX;
      const y = event.clientY;
      frame = requestAnimationFrame(() => {
        const bounds = area.getBoundingClientRect();
        target.style.setProperty(
          '--pointer-x',
          `${event.clientX - bounds.left}px`,
        );
        target.style.setProperty(
          '--pointer-y',
          `${event.clientY - bounds.top}px`,
        );
        target.dataset.tracking = 'true';
        target.dataset.lens = retractingRef?.current
          ? 'hidden'
          : lensState(document.elementFromPoint(x, y));
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(frame);
      delete target.dataset.tracking;
      delete target.dataset.lens;
    };

    area.addEventListener('pointermove', handleMove);
    area.addEventListener('pointerleave', handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', handleMove);
      area.removeEventListener('pointerleave', handleLeave);
    };
  }, [areaRef, targetRef, retractingRef]);
}

const FINE_POINTER = '(hover: hover) and (pointer: fine)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const CLICKABLE = 'a, button, summary, input, label';

function lensState(target: EventTarget | null) {
  if (!(target instanceof Element)) return 'medium';
  if (target.closest('[data-lens-retract]')) return 'hidden';
  if (target.closest('[data-component]')) return 'large';
  if (target.closest(CLICKABLE)) return 'hidden';
  return 'medium';
}
