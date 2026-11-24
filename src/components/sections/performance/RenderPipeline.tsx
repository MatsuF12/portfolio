import { Fit } from '@/components/ui/Fit';
import { getContent } from '@/i18n/getContent';

export function RenderPipeline() {
  const { pipeline } = getContent().performance;

  return (
    <ol className="border-line grid border-t md:grid-cols-5">
      {pipeline.map(({ stage, detail }) => (
        <li
          key={stage}
          className="border-line relative border-b py-6 md:border-r md:border-b-0 md:px-5 md:first:pl-0 md:last:border-r-0"
        >
          <span
            aria-hidden="true"
            className="bg-accent absolute top-[-3px] left-0 size-[5px] md:left-5 md:first:left-0"
          />
          <h3 className="font-display text-xl font-bold tracking-tight">
            <Fit>{stage}</Fit>
          </h3>
          <p className="text-ink-muted mt-2 text-sm text-pretty">
            <Fit>{detail}</Fit>
          </p>
        </li>
      ))}
    </ol>
  );
}
