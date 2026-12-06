import { Fit } from '@/components/ui/Fit';
import { cn } from '@/lib/cn';

const itemClassName =
  'hover:text-accent min-w-0 text-sm leading-snug font-mono tracking-[0.04em] transition-colors';

export function AboutHighlights({
  highlights,
}: {
  readonly highlights: readonly string[];
}) {
  const oddCount = highlights.length % 2 === 1;
  const lastIndex = highlights.length - 1;

  return (
    <>
      <ul
        className={cn(
          'border-line grid grid-cols-2 items-start gap-x-4 gap-y-3.5 border-t pt-5 sm:gap-x-6 sm:gap-y-3 md:hidden',
        )}
      >
        {highlights.map((highlight, index) => (
          <li
            key={highlight}
            className={cn(
              itemClassName,
              oddCount && index === lastIndex && 'col-span-2',
            )}
          >
            <Fit>{highlight}</Fit>
          </li>
        ))}
      </ul>
      <ul
        className={cn(
          'border-line text-label hidden flex-wrap gap-x-6 gap-y-2 border-t pt-5 font-mono tracking-[0.04em] md:flex',
        )}
      >
        {highlights.map((highlight) => (
          <li key={highlight} className="hover:text-accent transition-colors">
            <Fit>{highlight}</Fit>
          </li>
        ))}
      </ul>
    </>
  );
}
