'use client';

import { useRef } from 'react';
import { lighthouseReport } from '@/content/lighthouse';
import {
  gridStaggerDelayMs,
  useCountAnimation,
} from '@/hooks/useCountAnimation';
import { useGridColumnCount } from '@/hooks/useGridColumnCount';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/cn';
import { rate, ratingAlong, RATING_COLOR } from '@/lib/rating';
import type { Rating, ScoreReading } from '@/types/rating';

interface ScoreGridProps {
  readonly caption: string;
  /** Translated score names, by score id. */
  readonly scoreLabels: Readonly<Record<string, string>>;
  readonly ratingLabels: Readonly<Record<Rating, string>>;
}

export function ScoreGrid({
  caption,
  scoreLabels,
  ratingLabels,
}: ScoreGridProps) {
  const ref = useRef<HTMLDListElement>(null);
  const isVisible = useInView(ref);
  const columns = useGridColumnCount(2, 4);

  return (
    <div className="border-line border-y py-8">
      <p className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
        {caption}
      </p>
      <dl
        ref={ref}
        className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4"
      >
        {lighthouseReport.scores.map((score, index) => (
          <ScoreItem
            key={score.id}
            score={score}
            label={scoreLabels[score.id] ?? score.label}
            ratingLabels={ratingLabels}
            active={isVisible}
            delayMs={gridStaggerDelayMs(index, columns)}
          />
        ))}
      </dl>
    </div>
  );
}

interface ScoreItemProps {
  readonly score: ScoreReading;
  readonly label: string;
  readonly ratingLabels: Readonly<Record<Rating, string>>;
  readonly active: boolean;
  readonly delayMs: number;
}

function ScoreItem({
  score,
  label,
  ratingLabels,
  active,
  delayMs,
}: ScoreItemProps) {
  const { value, progress } = useCountAnimation(
    0,
    score.value,
    active,
    delayMs,
  );
  const finalRating = rate(score.value, score.thresholds, score.higherIsBetter);
  const shown = ratingAlong(progress, finalRating);

  return (
    <div>
      <dt className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
        {label}
      </dt>
      <dd className="mt-2">
        <span
          className={cn(
            'font-display block text-7xl leading-none font-black tabular-nums md:text-8xl',
            RATING_COLOR[shown],
          )}
        >
          {Math.round(value)}
        </span>
        <span className={cn('mt-2 block text-sm', RATING_COLOR[shown])}>
          {ratingLabels[shown]}
        </span>
      </dd>
    </div>
  );
}
