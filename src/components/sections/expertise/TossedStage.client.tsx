'use client';

import { useRef, type CSSProperties } from 'react';
import { useInView } from '@/hooks/useInView';
import { useRotatingIndex } from '@/hooks/useRotatingIndex';
import type { TossedLogo } from './TossedLogos';
import styles from './tossed-logos.module.css';

const BATCH_SIZE = 4;
const INTERVAL_MS = 3600;

interface TossedStageProps {
  readonly logos: readonly TossedLogo[];
}

export function TossedStage({ logos }: TossedStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { once: false, threshold: 0.15 });
  const batches = Math.ceil(logos.length / BATCH_SIZE);
  const flyingBatch = useRotatingIndex(batches, INTERVAL_MS, isVisible);

  return (
    <div
      ref={ref}
      data-playing={isVisible || undefined}
      className={styles.stage}
      aria-hidden="true"
    >
      {logos.map(({ name, path, color }, index) => (
        <span
          key={name}
          className={styles.logo}
          data-flying={
            Math.floor(index / BATCH_SIZE) === flyingBatch || undefined
          }
          style={{ ...flight(index), '--logo-color': color } as CSSProperties}
        >
          <svg viewBox="0 0 24 24">
            <path d={path} fillRule="evenodd" />
          </svg>
        </span>
      ))}
    </div>
  );
}

function flight(index: number): CSSProperties {
  const batch = Math.floor(index / BATCH_SIZE);
  const slot = index % BATCH_SIZE;
  const towardsCentre = slot < BATCH_SIZE / 2 ? 1 : -1;

  return {
    '--x': `${8 + slot * 22 + ((batch * 5 + slot * 3) % 9)}%`,
    '--delay': `${slot * 120}ms`,
    '--peak': 55 + ((index * 17) % 30),
    '--drift': `${towardsCentre * (2 + ((index * 7) % 4))}rem`,
    '--spin': `${(index % 2 === 0 ? 1 : -1) * (40 + ((index * 23) % 50))}deg`,
  } as CSSProperties;
}
