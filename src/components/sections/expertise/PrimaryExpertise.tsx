import type { ExpertiseGroup } from '@/types/expertise';

export function PrimaryExpertise({ group }: { group: ExpertiseGroup }) {
  return (
    <div className="border-line grid gap-4 border-t py-8 md:grid-cols-12 md:py-10">
      <h3 className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase md:col-span-3 md:pt-3">
        {group.title}
      </h3>
      <ul className="font-display flex flex-wrap gap-x-[0.6em] gap-y-1 text-[clamp(1.5rem,3.4vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.03em] md:col-span-9">
        {group.items.map((item, index) => (
          <li key={item} className="hover:text-accent transition-colors">
            {item}
            {index < group.items.length - 1 && (
              <span aria-hidden="true" className="text-ink-muted">
                ,
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
