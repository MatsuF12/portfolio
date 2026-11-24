import { FULL_PAGE_SEIGAIHA } from '@/config/atmosphere';
import { cn } from '@/lib/cn';
import { SeigaihaPattern } from './SeigaihaPattern';
import styles from './seigaiha.module.css';

/** Per-section wave wash when the viewport backdrop is covered by opaque sheets. */
export function SectionSeigaihaWash({ className }: { className?: string }) {
  if (!FULL_PAGE_SEIGAIHA) return null;

  return (
    <SeigaihaPattern
      aria-hidden
      className={cn(styles.patternSection, className)}
    />
  );
}