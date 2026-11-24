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
        <dt className={TERM_CLASS}>{work.challenge}</dt>
        <dd className="mt-2 text-pretty">{challenge}</dd>
      </div>
      <div>
        <dt className={TERM_CLASS}>{work.approach}</dt>
        <dd className="mt-2 text-pretty">{approach}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className={TERM_CLASS}>{work.contributions}</dt>
        <dd className="mt-2">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {contributions.map((contribution) => (
              <li key={contribution} className="border-line border-t py-2.5">
                {contribution}
              </li>
            ))}
          </ul>
        </dd>
      </div>
    </dl>
  );
}
