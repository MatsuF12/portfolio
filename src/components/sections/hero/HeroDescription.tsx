import { Fit } from '@/components/ui/Fit';
import { cn } from '@/lib/cn';
import styles from './hero.module.css';
import { waveStep } from './waveStep';

interface HeroDescriptionProps {
  readonly children: string;
  /** Position in the wave that follows the headline. */
  readonly step: number;
  readonly className?: string;
}

export function HeroDescription({
  children,
  step,
  className,
}: HeroDescriptionProps) {
  return (
    <p
      data-component="HeroDescription"
      style={waveStep(step)}
      className={cn(
        styles.wave,
        styles.dimmedStart,
        'text-lead text-ink-muted max-w-[34rem] text-pretty',
        className,
      )}
    >
      <Fit>{children}</Fit>
    </p>
  );
}
