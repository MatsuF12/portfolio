import Image from 'next/image';
import { CompanyLogo } from '@/components/logos/CompanyLogo';
import { companies } from '@/content/companies';
import { cn } from '@/lib/cn';
import type { Company } from '@/types/company';
import type { ExperienceEntry } from '@/types/experience';
import styles from './experience.module.css';

interface ExperienceRowProps {
  readonly entry: ExperienceEntry;
  /** Word placed before the list of earlier roles at the same company. */
  readonly previouslyLabel: string;
}

export function ExperienceRow({ entry, previouslyLabel }: ExperienceRowProps) {
  const [currentRole, ...previousRoles] = entry.roles;
  const company: Company = companies[entry.companyId];

  return (
    <li
      tabIndex={0}
      className={cn(
        styles.row,
        'border-line group grid gap-x-10 gap-y-6 border-t py-8 md:grid-cols-3 md:py-10',
      )}
    >
      <div>
        <p className="font-display text-5xl leading-none font-black tracking-[-0.04em] lg:text-6xl">
          {entry.period}
        </p>
        <h3 className="font-display mt-4 text-2xl font-bold tracking-tight lg:text-3xl">
          {currentRole}
        </h3>
        {previousRoles.length > 0 && (
          <p className="text-ink-muted mt-2 text-sm">
            {previouslyLabel} {previousRoles.join(', ')}
          </p>
        )}
        <div className="text-ink-muted mt-5 flex items-center [--logo-height:2.4rem]">
          <span className="sr-only">{company.name}</span>
          <span aria-hidden="true" className="contents">
            <CompanyLogo companyId={entry.companyId} asReference />
          </span>
        </div>
        {entry.location && (
          <p className="text-label text-ink-muted mt-3 font-mono tracking-[0.08em] uppercase">
            {entry.location}
          </p>
        )}
      </div>
      <div className={styles.visual}>
        {company.image ? (
          <Image
            src={company.image}
            alt=""
            width={800}
            height={500}
            sizes="(min-width: 48rem) 30vw, 100vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>
            <span className="text-label font-mono tracking-[0.08em] uppercase">
              {company.name}
            </span>
          </div>
        )}
      </div>
      <ul className="md:text-right">
        {entry.focus.map((item) => (
          <li
            key={item}
            className="border-line border-b py-2.5 first:pt-0 last:border-b-0"
          >
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}
