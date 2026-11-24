import type { ExpertiseGroup } from '@/types/expertise';

export function SecondaryExpertise({
  groups,
}: {
  groups: readonly ExpertiseGroup[];
}) {
  return (
    <div className="border-line grid gap-x-10 gap-y-10 border-t pt-8 sm:grid-cols-2 md:grid-cols-4 md:pt-10">
      {groups.map(({ id, title, items }) => (
        <div key={id}>
          <h3 className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
            {title}
          </h3>
          <ul className="text-ink-muted mt-4 space-y-1.5">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
