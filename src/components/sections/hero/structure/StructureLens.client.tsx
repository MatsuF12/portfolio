'use client';

import { actionControlClassName } from '@/components/ui/actionControl';
import { ChevronRightIcon } from '@/components/ui/icons/ChevronRightIcon';
import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { cn } from '@/lib/cn';
import { useEffect, useRef, useState } from 'react';
import { useComponentBoxes } from '@/hooks/useComponentBoxes';
import { usePointerPosition } from '@/hooks/usePointerPosition';
import styles from './structure.module.css';
import { StructureSheet } from './StructureSheet';

interface StructureLensProps {
  readonly showLabel: string;
  readonly hideLabel: string;
}

export function StructureLens({ showLabel, hideLabel }: StructureLensProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const regionRef = useRef<HTMLElement | null>(null);
  const retractingRef = useRef(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isRetracting, setIsRetracting] = useState(false);

  useEffect(() => {
    retractingRef.current = isRetracting && !isPinned;
  }, [isRetracting, isPinned]);

  const attachOverlay = (overlay: HTMLDivElement | null) => {
    overlayRef.current = overlay;
    regionRef.current = (overlay?.offsetParent as HTMLElement | null) ?? null;
  };

  const measured = useComponentBoxes(regionRef);
  usePointerPosition(regionRef, overlayRef, retractingRef);

  const stopRetracting = () => setIsRetracting(false);

  const startRetracting = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || isPinned) return;
    setIsRetracting(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.dataset.lens = 'hidden';
    }
  };

  const endRetracting = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    stopRetracting();
  };

  useEffect(() => {
    const region = regionRef.current;
    const overlay = overlayRef.current;
    const canTrack =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!region || !overlay || !canTrack) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || isPinned || !overlay.dataset.tracking) return;
      setIsRetracting(true);
      overlay.dataset.lens = 'hidden';
    };

    region.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', stopRetracting);
    window.addEventListener('pointercancel', stopRetracting);

    return () => {
      region.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', stopRetracting);
      window.removeEventListener('pointercancel', stopRetracting);
    };
  }, [isPinned]);

  return (
    <>
      <button
        type="button"
        data-lens-retract
        aria-pressed={isPinned}
        onClick={() => setIsPinned((current) => !current)}
        onPointerDown={startRetracting}
        onPointerUp={endRetracting}
        onPointerCancel={endRetracting}
        className={cn(
          actionControlClassName,
          'text-ink-muted hover:text-ink aria-pressed:text-accent relative z-40 cursor-pointer',
        )}
      >
        {isPinned ? hideLabel : showLabel}
        <ChevronRightIcon
          className={cn(
            inlineIconClassName,
            'transition-transform duration-300',
            isPinned && 'rotate-90',
          )}
        />
      </button>
      <div
        ref={attachOverlay}
        aria-hidden="true"
        className={styles.overlay}
        data-pinned={isPinned || undefined}
        data-retracting={(isRetracting && !isPinned) || undefined}
      >
        <div className={styles.track}>
          <div className={styles.ring} />
          <div className={styles.lens}>
            <StructureSheet {...measured} />
          </div>
        </div>
      </div>
    </>
  );
}
