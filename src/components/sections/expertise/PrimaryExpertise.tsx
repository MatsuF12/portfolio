import { Fit } from '@/components/ui/Fit';
import { getContent } from '@/i18n/getContent';
import { locales } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';
import type { ExpertiseGroup } from '@/types/expertise';

export function PrimaryExpertise({ group }: { group: ExpertiseGroup }) {
  const locale = getRequestLocale();
  // The same list in the other languages, laid out invisibly in the same
  // cell, so the block is as tall as its longest wrap in any language.
  const otherItems = locales
    .filter((other) => other !== locale)
    .map(
      (other) =>
        getContent(other).expertise.find(({ id }) => id === group.id)?.items,
    )
    .filter((items) => items && items.join() !== group.items.join());

  return (
    <div className="border-line grid gap-4 border-t py-8 md:grid-cols-12 md:py-10">
      <h3 className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase md:col-span-3 md:pt-3">
        <Fit>{group.title}</Fit>
      </h3>
      <div className="grid md:col-span-9">
        <ItemList items={group.items} />
        {otherItems.map(
          (items) =>
            items && <ItemList key={items.join()} items={items} sizerOnly />,
        )}
      </div>
    </div>
  );
}

interface ItemListProps {
  readonly items: readonly string[];
  /** Takes up space without being seen, read, or focused. */
  readonly sizerOnly?: boolean;
}

function ItemList({ items, sizerOnly = false }: ItemListProps) {
  return (
    <ul
      aria-hidden={sizerOnly || undefined}
      inert={sizerOnly}
      className={cn(
        'font-display flex flex-wrap gap-x-[0.6em] gap-y-1 text-[clamp(1.5rem,3.4vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.03em] [grid-area:1/1]',
        sizerOnly && 'invisible',
      )}
    >
      {items.map((item, index) => (
        <li key={item} className="hover:text-accent transition-colors">
          {item}
          {index < items.length - 1 && (
            <span aria-hidden="true" className="text-ink-muted">
              ,
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
