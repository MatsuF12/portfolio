import { Fit } from '@/components/ui/Fit';

export function PerformanceAreaItemList({
  items,
}: {
  readonly items: readonly string[];
}) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item}
          className="border-line text-ink border-t py-2.5 text-sm leading-snug"
        >
          <Fit>{item}</Fit>
        </li>
      ))}
    </ul>
  );
}
