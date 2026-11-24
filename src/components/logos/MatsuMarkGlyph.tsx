import { cn } from '@/lib/cn';

/** Three seigaiha arcs; shared by the header wordmark and the site icon. */
export function MatsuMarkGlyph({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={cn('h-7 w-7 shrink-0', className)}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        transform="translate(14 14)"
      >
        <circle r="12" />
        <circle r="8" />
        <circle r="4" />
      </g>
    </svg>
  );
}