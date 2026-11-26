import { Fit } from '@/components/ui/Fit';
import { cn } from '@/lib/cn';
import { splitHighlightColumns } from './splitHighlightColumns';

const itemClassName =
  'hover:text-accent text-label text-sm leading-snug font-mono tracking-[0.04em] transition-colors';

export function AboutHighlights({
  highlights,
}: {
  readonly highlights: readonly string[];
}) {
  const [left, right] = splitHighlightColumns(highlights);

  return (
    <>
      <HighlightColumns
        columns={[left, right]}
        className="md:hidden"
        listClassName="flex min-w-0 flex-1 flex-col gap-y-3"
      />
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

function HighlightColumns({
  columns,
  className,
  listClassName,
}: HighlightColumnsProps) {
  return (
    <div
      className={cn(
        'border-line flex gap-x-6 border-t pt-5',
        className,
      )}
    >
      {columns.map((column, columnIndex) => (
        <ul key={columnIndex} className={listClassName}>
          {column.map((highlight) => (
            <li key={highlight} className={itemClassName}>
              <Fit>{highlight}</Fit>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

interface HighlightColumnsProps {
  readonly columns: readonly [readonly string[], readonly string[]];
  readonly className?: string;
  readonly listClassName?: string;
}