import { Fit } from '@/components/ui/Fit';
import { getContent } from '@/i18n/getContent';
import type { Project } from '@/types/project';

type ProjectFactsProps = Pick<
  Project,
  'challenge' | 'approach' | 'contributions'
>;

const TERM_CLASS =
  'text-label text-ink-muted font-mono tracking-[0.08em] uppercase';

export function ProjectFacts({
  challenge,
  approach,
  contributions,
}: ProjectFactsProps) {
  const { work } = getContent().ui;

  return (
    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>
        <dt className={TERM_CLASS}>
          <Fit>{work.challenge}</Fit>
        </dt>
        <dd className="mt-2 text-pretty">
          <Fit>{challenge}</Fit>
        </dd>
      </div>
      <div>
        <dt className={TERM_CLASS}>
          <Fit>{work.approach}</Fit>
        </dt>
        <dd className="mt-2 text-pretty">
          <Fit>{approach}</Fit>
        </dd>
      </div>
      <div className="sm:col-span-2">
        <dt className={TERM_CLASS}>
          <Fit>{work.contributions}</Fit>
        </dt>
        <dd className="mt-2">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {contributions.map((contribution) => (
              <li
                key={contribution}
                className="border-line hover:text-accent border-t py-2.5 transition-colors"
              >
                <Fit>{contribution}</Fit>
              </li>
            ))}
          </ul>
        </dd>
      </div>
    </dl>
  );
}
