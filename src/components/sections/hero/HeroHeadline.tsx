import type { CSSProperties } from 'react';
import { Fit } from '@/components/ui/Fit';
import { cn } from '@/lib/cn';
import styles from './hero.module.css';

const INDENTED_LINE = 1;

export function HeroHeadline({ lines }: { lines: readonly string[] }) {
  return (
    <h1 data-component="HeroHeadline" className={styles.headline}>
      {lines.map((line, index) => (
        <span
          key={line}
          className={cn(styles.line, index === INDENTED_LINE && 'md:pl-[14vw]')}
        >
          <span
            className={styles.lineInner}
            style={{ '--line-index': index } as CSSProperties}
          >
            <Fit>{line}</Fit>
          </span>{' '}
        </span>
      ))}
    </h1>
  );
}
