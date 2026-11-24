import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { CompanyLogo } from '@/components/logos/CompanyLogo';
import { Fit } from '@/components/ui/Fit';
import { companies } from '@/content/companies';
import { otherLocaleVariants } from '@/i18n/localeVariants';
import type { Locale } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';
import { formatExperienceImageAlt } from '@/lib/seo';
import type { Company } from '@/types/company';
import type { ExperienceEntry } from '@/types/experience';
import { ExperiencePeriod } from './ExperiencePeriod';
import styles from './experience.module.css';

export function ExperienceRow({
  entry,
  previouslyLabel,
  previewHint,
  previewSite,
  previewImageAltTemplate,
}: ExperienceRowProps) {
  const [currentRole, ...previousRoles] = entry.roles;
  const company: Company = companies[entry.companyId];
  const locale = getRequestLocale();
  const previously = `${previouslyLabel} ${previousRoles.join(', ')}`;

  return (
    <li
      tabIndex={0}
      className={cn(
        styles.row,
        'border-line group grid gap-x-10 gap-y-4 border-t py-8 md:grid-cols-3 md:gap-y-6 md:py-10',
      )}
    >
      <div>
        <p className="font-display text-5xl leading-none font-black tracking-[-0.04em] lg:text-6xl">
          <ExperiencePeriod period={entry.period} />
        </p>
        <h3 className="font-display mt-4 text-2xl font-bold tracking-tight lg:text-3xl">
          <Fit>{currentRole}</Fit>
        </h3>
        {previousRoles.length > 0 && (
          <p className="text-ink-muted mt-2 text-sm">
            <Fit
              variants={previouslyVariants(
                locale,
                previouslyLabel,
                previousRoles,
              )}
            >
              {previously}
            </Fit>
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
            <Fit>{entry.location}</Fit>
          </p>
        )}
      </div>
      <div className={styles.visual}>
        {company.image ? (
          <>
            <OptimizedImage
              preset="experience"
              src={company.image}
              alt={formatExperienceImageAlt(
                previewImageAltTemplate,
                company.name,
              )}
              width={800}
              height={500}
              className={styles.image}
              style={
                company.experienceImageObjectPosition
                  ? { objectPosition: company.experienceImageObjectPosition }
                  : undefined
              }
            />
            <div className={styles.revealCue} aria-hidden="true">
              <span className={styles.revealIcon} />
              <span className="text-label font-mono tracking-[0.08em] uppercase">
                <Fit>{previewSite}</Fit>
              </span>
              <span className={styles.revealHint}>
                <Fit>{previewHint}</Fit>
              </span>
              <span className={styles.revealCompany}>
                <Fit>{company.name}</Fit>
              </span>
            </div>
          </>
        ) : (
          <div className={styles.placeholder}>
            <span className="text-label font-mono tracking-[0.08em] uppercase">
              {company.name}
            </span>
          </div>
        )}
      </div>
      <ul className={cn(styles.focusList, 'md:text-right')}>
        {entry.focus.map((item) => (
          <li key={item}>
            <Fit>{item}</Fit>
          </li>
        ))}
      </ul>
    </li>
  );
}

interface ExperienceRowProps {
  readonly entry: ExperienceEntry;
  readonly previouslyLabel: string;
  readonly previewHint: string;
  readonly previewSite: string;
  readonly previewImageAltTemplate: string;
}

function previouslyVariants(
  locale: Locale,
  label: string,
  roles: readonly string[],
) {
  return otherLocaleVariants(locale, label).map((translatedLabel, index) =>
    `${translatedLabel} ${roles
      .map((role) => otherLocaleVariants(locale, role)[index])
      .join(', ')}`,
  );
}