import type { CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import styles from './hero.module.css';

function asHeadlineRow(text: string): string {
  return text.replace(/\s+/g, '\u00A0');
}

export function HeroHeadline({ lines }: { lines: readonly string[] }) {
  return (
    <h1 data-component="HeroHeadline" className={styles.headline}>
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
            {asHeadlineRow(line)}
          </span>
        </span>
      ))}
    </h1>
  );
}

const INDENTED_LINE = 1;
