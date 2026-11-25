import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { CompanyLogo } from '@/components/logos/CompanyLogo';
import { Marquee } from '@/components/motion/marquee/Marquee';
import { cn } from '@/lib/cn';
import { Fit } from '@/components/ui/Fit';
import { marqueeCompanyIds } from '@/content/companies';
import sectionStyles from '@/components/ui/section.module.css';
import { sectionPaddingCompactClassName } from '@/components/ui/sectionSpacing';
import { getContent } from '@/i18n/getContent';

const HEADING_ID = 'companies-heading';

export function CompanyLogoMarquee() {
  const { companies } = getContent().ui;
  const logos = marqueeCompanyIds.map((companyId) => (
    <CompanyLogo key={companyId} companyId={companyId} />
  ));
  const logoReferences = marqueeCompanyIds.map((companyId) => (
    <CompanyLogo key={companyId} companyId={companyId} asReference />
  ));

  return (
    <section
      id="companies"
      aria-labelledby={HEADING_ID}
      className={cn(
        sectionStyles.section,
        'atmosphere-surface section-sheet-end text-ink-muted border-line border-t',
        sectionPaddingCompactClassName,
        '[--logo-height:1.75rem] md:[--logo-height:2.25rem]',
      )}
    >
      <AtmosphereFill />
      <Marquee
        items={logos}
        cloneItems={logoReferences}
        pauseLabel={companies.pauseLabel}
        pauseText={companies.pause}
        playText={companies.play}
        header={
          <h2
            id={HEADING_ID}
            className="text-label font-mono tracking-[0.08em] uppercase"
          >
            <Fit>{companies.heading}</Fit>
          </h2>
        }
      />
    </section>
  );
}
