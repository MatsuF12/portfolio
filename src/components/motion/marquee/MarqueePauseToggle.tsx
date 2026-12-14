import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { PauseIcon } from '@/components/ui/icons/PauseIcon';
import { PlayIcon } from '@/components/ui/icons/PlayIcon';
import { cn } from '@/lib/cn';
import styles from './marquee.module.css';

interface MarqueePauseToggleProps {
  readonly label: string;
  readonly pauseText: string;
  readonly playText: string;
}

export function MarqueePauseToggle({
  label,
  pauseText,
  playText,
}: MarqueePauseToggleProps) {
  return (
    <label
      className={cn(
        styles.control,
        'text-label text-ink-muted hover:text-ink has-focus-visible:outline-accent inline-flex cursor-pointer items-center font-mono tracking-[0.08em] uppercase transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-4',
      )}
    >
      <input
        type="checkbox"
        aria-label={label}
        className={cn(styles.toggle, 'sr-only')}
      />
      <span
        aria-hidden="true"
        className={cn(
          styles.whenRunning,
          'inline-flex items-center gap-[0.35em]',
        )}
      >
        <PauseIcon className={inlineIconClassName} />
        {pauseText}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          styles.whenPaused,
          'inline-flex items-center gap-[0.35em]',
        )}
      >
        <PlayIcon className={inlineIconClassName} />
        {playText}
      </span>
    </label>
  );
}
