import { Fit } from '@/components/ui/Fit';
import { AccordionItem } from '@/components/ui/accordion/AccordionItem.client';
import { getContent } from '@/i18n/getContent';
import { PerformanceAreaItemList } from './PerformanceAreaItemList';

export function PerformanceAreas() {
  const { areas } = getContent().performance;

  return (
    <>
      <div className="border-line flex flex-col gap-5 border-t pt-6 md:hidden">
        {areas.map((area, index) => (
          <AccordionItem
            key={area.id}
            id={area.id}
            defaultOpen={index === 0}
            title={<Fit>{area.title}</Fit>}
          >
            <PerformanceAreaItemList items={area.items} />
          </AccordionItem>
        ))}
      </div>
      <div className="hidden gap-10 md:grid md:grid-cols-3">
        {areas.map(({ id, title, items }) => (
          <div key={id}>
            <h3 className="text-label text-ink-muted font-mono tracking-[0.04em]">
              <Fit>{title}</Fit>
            </h3>
            <div className="mt-4">
              <PerformanceAreaItemList items={items} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
