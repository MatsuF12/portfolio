'use client';

import { useRef, useState } from 'react';
import { useComponentBoxes } from '@/hooks/useComponentBoxes';
import { usePointerPosition } from '@/hooks/usePointerPosition';
import styles from './structure.module.css';
import { StructureSheet } from './StructureSheet';

interface StructureLensProps {
  readonly showLabel: string;
  readonly hideLabel: string;
}

/**
 * Reveals how the hero is built: the real component boundaries and names,
 * measured from the page. The button shows everything at once and works with
 * keyboard and touch; with a mouse, a lens follows the pointer instead.
 */
export function StructureLens({ showLabel, hideLabel }: StructureLensProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const regionRef = useRef<HTMLElement | null>(null);
  const [isPinned, setIsPinned] = useState(false);

  const attachOverlay = (overlay: HTMLDivElement | null) => {
    overlayRef.current = overlay;
    // The overlay fills its positioned ancestor, which is the hero section.
    regionRef.current = (overlay?.offsetParent as HTMLElement | null) ?? null;
  };

  const measured = useComponentBoxes(regionRef);
  usePointerPosition(regionRef, overlayRef);

  return (
    <>
      <button
        type="button"
        aria-pressed={isPinned}
        onClick={() => setIsPinned((current) => !current)}
        className="text-label text-ink-muted hover:text-ink aria-pressed:text-accent relative z-40 cursor-pointer font-mono tracking-[0.08em] uppercase transition-colors"
      >
        {isPinned ? hideLabel : showLabel}
      </button>
      <div
        ref={attachOverlay}
        aria-hidden="true"
        className={styles.overlay}
        data-pinned={isPinned || undefined}
      >
        <div className={styles.lens}>
          <StructureSheet {...measured} />
        </div>
      </div>
    </>
  );
}
