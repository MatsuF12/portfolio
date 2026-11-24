import { cn } from '@/lib/cn';
import styles from './hero.module.css';
import { waveStep } from './waveStep';

interface ScrollCueProps {
  readonly label: string;
  /** Position in the wave that follows the headline. */
  readonly step: number;
  readonly className?: string;
}

export function ScrollCue({ label, step, className }: ScrollCueProps) {
  return (
    <a
      href="#companies"
      data-component="ScrollCue"
      style={waveStep(step)}
      className={cn(
        styles.wave,
        'text-label text-ink-muted hover:text-ink flex items-center gap-3 font-mono tracking-[0.08em] uppercase transition-colors',
        className,
      )}
    >
      {label}
      <span aria-hidden="true" className="bg-line block h-10 w-px">
        <span className={cn(styles.cueLine, 'bg-ink block h-full w-px')} />
      </span>
    </a>
  );
}
