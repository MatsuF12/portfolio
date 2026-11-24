'use client';

import { actionControlClassName } from '@/components/ui/actionControl';
import { cn } from '@/lib/cn';
import { useRef, useState } from 'react';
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
  const [isPinned, setIsPinned] = useState(false);

  const attachOverlay = (overlay: HTMLDivElement | null) => {
    overlayRef.current = overlay;
    regionRef.current = (overlay?.offsetParent as HTMLElement | null) ?? null;
  };

  const measured = useComponentBoxes(regionRef);
  usePointerPosition(regionRef, overlayRef);

  return (
    <>
      <button
        type="button"
        data-lens-retract
        aria-pressed={isPinned}
        onClick={() => setIsPinned((current) => !current)}
        className={cn(
          actionControlClassName,
          'text-ink-muted hover:text-ink aria-pressed:text-accent relative z-40 cursor-pointer',
        )}
      >
        {isPinned ? hideLabel : showLabel}
      </button>
      <div
        ref={attachOverlay}
        aria-hidden="true"
        className={styles.overlay}
        data-pinned={isPinned || undefined}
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
