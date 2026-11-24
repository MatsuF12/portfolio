import { cn } from '@/lib/cn';
import { MatsuMarkGlyph } from './MatsuMarkGlyph';

interface MatsuMarkProps {
  readonly className?: string;
  readonly name: string;
}

/**
 * The personal mark: three arcs of the seigaiha wave next to the wordmark.
 * The arcs reuse the same geometry as the hero background, drawn smaller.
 */
export function MatsuMark({ className, name }: MatsuMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <MatsuMarkGlyph className="text-accent" />
      <span className="font-display text-2xl leading-none font-black tracking-[-0.04em]">
        {name}
      </span>
    </span>
  );
}
