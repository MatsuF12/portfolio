'use client';

import { useEffect, useRef, useState } from 'react';
import {
  gridStaggerDelayMs,
  useCountAnimation,
} from '@/hooks/useCountAnimation';
import { useGridColumnCount } from '@/hooks/useGridColumnCount';
import { useInView } from '@/hooks/useInView';
import { useStaggeredGate } from '@/hooks/useStaggeredGate';
import { useWebVitals, type WebVitalName } from '@/hooks/useWebVitals';
import { formatWebVital } from '@/lib/formatWebVital';
import { cn } from '@/lib/cn';
import { rate, ratingAlong, RATING_COLOR } from '@/lib/rating';
import type { Rating, RatingThresholds } from '@/types/rating';
import styles from './web-vitals.module.css';

export function WebVitals({
  caption,
  pendingLabels,
  ratingLabels,
}: WebVitalsProps) {
  const readings = useWebVitals();
  const ref = useRef<HTMLDListElement>(null);
  const isVisible = useInView(ref);
  const columns = useGridColumnCount(2, 5);

  return (
    <div className="mt-10">
      <p className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
        {caption}
      </p>
      <dl
        ref={ref}
        className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6 font-mono md:grid-cols-5"
      >
        {VITALS.map((vital, index) => (
          <VitalItem
            key={vital.name}
            vital={vital}
            reading={readings[vital.name]}
            pendingLabel={pendingLabels[vital.pending]}
            measureAgainLabel={pendingLabels.measureAgain}
            ratingLabels={ratingLabels}
            inView={isVisible}
            delayMs={gridStaggerDelayMs(index, columns)}
          />
        ))}
      </dl>
    </div>
  );
}

function VitalItem({
  vital,
  reading,
  pendingLabel,
  measureAgainLabel,
  ratingLabels,
  inView,
  delayMs,
}: VitalItemProps) {
  const staggerOpen = useStaggeredGate(inView, delayMs);
  const { value, progress } = useCountAnimation(
    vital.origin,
    reading ?? vital.origin,
    staggerOpen && reading !== undefined,
  );
  const finalRating =
    reading === undefined ? undefined : rate(reading, vital.thresholds, false);
  const shown = finalRating && ratingAlong(progress, finalRating);

  return (
    <div className={cn(vital.pending === 'interact' && 'cursor-pointer')}>
      <dt className="text-label text-ink-muted tracking-[0.08em]">
        {vital.name}
      </dt>
      <dd className="mt-1 min-h-16" aria-live="off">
        {shown ? (
          <>
            <span
              className={cn('block text-4xl tabular-nums', RATING_COLOR[shown])}
            >
              {formatWebVital(vital.name, value)}
            </span>
            <span className={cn('mt-1 block text-xs', RATING_COLOR[shown])}>
              {ratingLabels[shown]}
            </span>
          </>
        ) : vital.pending === 'measuring' ? (
          <PendingMeasureLabel
            label={pendingLabel}
            staleLabel={measureAgainLabel}
            waiting={reading === undefined}
          />
        ) : (
          <span className="text-ink-muted text-sm">{pendingLabel}</span>
        )}
      </dd>
    </div>
  );
}

const MEASURE_STALE_MS = 5000;

function PendingMeasureLabel({
  label,
  staleLabel,
  waiting,
}: PendingMeasureLabelProps) {
  const [stale, setStale] = useState(false);

  useEffect(() => {
    if (!waiting) {
      setStale(false);
      return;
    }

    const timeout = window.setTimeout(() => setStale(true), MEASURE_STALE_MS);
    return () => window.clearTimeout(timeout);
  }, [waiting]);

  if (stale) {
    return <span className="text-ink-muted text-sm">{staleLabel}</span>;
  }

  return (
    <span className={cn('text-sm', styles.pendingMeasure)}>
      {label}
      <span className={styles.ellipsisDots} aria-hidden="true" />
    </span>
  );
}

interface PendingMeasureLabelProps {
  readonly label: string;
  readonly staleLabel: string;
  readonly waiting: boolean;
}

type PendingKind = 'measuring' | 'interact';

interface WebVitalsProps {
  readonly caption: string;
  readonly pendingLabels: Readonly<
    Record<PendingKind, string> & { readonly measureAgain: string }
  >;
  readonly ratingLabels: Readonly<Record<Rating, string>>;
}

interface VitalItemProps {
  readonly vital: VitalSpec;
  readonly reading: number | undefined;
  readonly pendingLabel: string;
  readonly measureAgainLabel: string;
  readonly ratingLabels: Readonly<Record<Rating, string>>;
  readonly inView: boolean;
  readonly delayMs: number;
}

interface VitalSpec {
  readonly name: WebVitalName;
  readonly pending: PendingKind;
  readonly origin: number;
  readonly thresholds: RatingThresholds;
}

const VITALS: readonly VitalSpec[] = [
  {
    name: 'TTFB',
    pending: 'measuring',
    origin: 4000,
    thresholds: { good: 800, needsImprovement: 1800 },
  },
  {
    name: 'FCP',
    pending: 'measuring',
    origin: 6000,
    thresholds: { good: 1800, needsImprovement: 3000 },
  },
  {
    name: 'LCP',
    pending: 'measuring',
    origin: 8000,
    thresholds: { good: 2500, needsImprovement: 4000 },
  },
  {
    name: 'CLS',
    pending: 'measuring',
    origin: 0.6,
    thresholds: { good: 0.1, needsImprovement: 0.25 },
  },
  {
    name: 'INP',
    pending: 'interact',
    origin: 1200,
    thresholds: { good: 200, needsImprovement: 500 },
  },
];
