import { Fit } from '@/components/ui/Fit';
import { getContent } from '@/i18n/getContent';
import { cn } from '@/lib/cn';
import type { ProjectLayer } from '@/types/project';
import styles from './projects.module.css';

export function LayerDiagram({ layers }: { layers: readonly ProjectLayer[] }) {
  const { work } = getContent().ui;

  return (
    <figure>
      <div className={cn(styles.blueprint, 'border-line border p-4 md:p-6')}>
        {layers.map(({ label, nodes }) => (
          <div key={label} className="mb-5 last:mb-0">
            <p className="text-label text-ink-muted mb-2 font-mono tracking-[0.08em] uppercase">
              <Fit>{label}</Fit>
            </p>
            <ul className="flex flex-wrap gap-2">
              {nodes.map((node) => (
                <li
                  key={node}
                  className="bg-canvas border-ink-muted text-label hover:text-accent border border-dashed px-3 py-2.5 text-center font-mono transition-colors"
                >
                  <Fit>{node}</Fit>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="text-label text-ink-muted mt-3 font-mono">
        <Fit>{work.diagramNote}</Fit>
      </figcaption>
    </figure>
  );
}
