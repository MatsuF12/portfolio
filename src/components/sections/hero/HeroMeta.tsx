import { Fit } from '@/components/ui/Fit';
import { cn } from '@/lib/cn';
import styles from './hero.module.css';
import { waveStep } from './waveStep';

interface HeroMetaItem {
  readonly label: string;
  readonly value: string;
}

interface HeroMetaProps {
  readonly items: readonly HeroMetaItem[];
  readonly className?: string;
}

export function HeroMeta({ items, className }: HeroMetaProps) {
  return (
    <dl
      data-component="HeroMeta"
      className={cn('text-label grid gap-2 font-mono', className)}
    >
      {items.map(({ label, value }, index) => (
        <div
          key={label}
          style={waveStep(index)}
          className={cn(styles.wave, 'grid grid-cols-[7rem_1fr] gap-4')}
        >
          <dt className="text-ink-muted tracking-[0.08em] uppercase">
            <Fit>{label}</Fit>
          </dt>
          <dd>
            <Fit>{value}</Fit>
          </dd>
        </div>
      ))}
    </dl>
  );
}
