import { Fit } from '@/components/ui/Fit';
import { getContent } from '@/i18n/getContent';

export function PerformanceAreas() {
  const { areas } = getContent().performance;

  return (
    <div className="grid gap-10 md:grid-cols-3">
      {areas.map(({ id, title, items }) => (
        <div key={id}>
          <h3 className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
            <Fit>{title}</Fit>
          </h3>
          <ul className="mt-4">
            {items.map((item) => (
              <li key={item} className="border-line border-t py-2.5">
                <Fit>{item}</Fit>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
