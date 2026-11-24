import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/cn';
import styles from './marquee.module.css';
import { MarqueePauseToggle } from './MarqueePauseToggle';

interface MarqueeProps {
  readonly items: readonly ReactNode[];
  /** Lighter stand-ins for the hidden copy. Defaults to `items`. */
  readonly cloneItems?: readonly ReactNode[];
  readonly pauseLabel: string;
  readonly pauseText: string;
  readonly playText: string;
  readonly header?: ReactNode;
  readonly className?: string;
}

const COPIES = ['original', 'clone'] as const;

export function Marquee({
  items,
  cloneItems = items,
  pauseLabel,
  pauseText,
  playText,
  header,
  className,
}: MarqueeProps) {
  return (
    <div className={cn(styles.root, className)}>
      <Container className="mb-8 flex items-center justify-between gap-6">
        {header}
        <MarqueePauseToggle
          label={pauseLabel}
          pauseText={pauseText}
          playText={playText}
        />
      </Container>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {COPIES.map((copy) => (
            <ul
              key={copy}
              className={styles.group}
              aria-hidden={copy === 'clone' || undefined}
            >
              {(copy === 'clone' ? cloneItems : items).map((item, index) => (
                <li key={index} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
