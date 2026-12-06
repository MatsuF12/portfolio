import { actionControlClassName } from '@/components/ui/actionControl';
import { ArrowDownIcon } from '@/components/ui/icons/ArrowDownIcon';
import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { cn } from '@/lib/cn';
import styles from './hero.module.css';
import { waveStep } from './waveStep';

interface ScrollCueProps {
  readonly label: string;

  readonly step: number;
  readonly className?: string;
}

export function ScrollCue({ label, step, className }: ScrollCueProps) {
  return (
    <a
      href="#companies"
      data-component="ScrollCue"
      data-lens-retract
      style={waveStep(step)}
      className={cn(
        styles.wave,
        actionControlClassName,
        'group text-ink-muted hover:text-ink gap-3',
        className,
      )}
    >
      {label}
      <ArrowDownIcon
        className={cn(
          inlineIconClassName,
          'text-ink-muted group-hover:text-ink',
        )}
      />
      <span aria-hidden="true" className="bg-line block h-10 w-px">
        <span className={cn(styles.cueLine, 'bg-ink block h-full w-px')} />
      </span>
    </a>
  );
}
