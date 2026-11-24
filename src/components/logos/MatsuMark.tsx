import { cn } from '@/lib/cn';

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
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        className="text-accent h-7 w-7 shrink-0"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          transform="translate(14 14)"
        >
          <circle r="12" />
          <circle r="8" />
          <circle r="4" />
        </g>
      </svg>
      <span className="font-display text-2xl leading-none font-black tracking-[-0.04em]">
        {name}
      </span>
    </span>
  );
}
