import type { CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import styles from './hero.module.css';

interface HeroHeadlineProps {
  readonly lines: readonly string[];
  /** Screen-reader-only prefix so the H1 names the person and role
   *  without changing the visual headline. */
  readonly prefix?: string;
}

export function HeroHeadline({ lines, prefix }: HeroHeadlineProps) {
  return (
    <h1 data-component="HeroHeadline" className={styles.headline}>
      {prefix ? <span className="sr-only">{prefix}: </span> : null}
      {lines.map((line, index) => (
        <span
          key={line}
          className={cn(
            styles.line,
            index === INDENTED_LINE && 'md:pl-[min(14vw,11rem)]',
          )}
        >
          <span
            className={styles.lineInner}
            style={{ '--line-index': index } as CSSProperties}
          >
            <span className={styles.lineText}>{line}</span>
          </span>
        </span>
      ))}
    </h1>
  );
}

const INDENTED_LINE = 1;
