import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { FooterLocalTime } from '@/components/layout/FooterLocalTime.client';
import { Fit } from '@/components/ui/Fit';
import { SectionFrame, sectionSurfaceClassName } from '@/components/ui/Section';
import { sectionPaddingCompactClassName } from '@/components/ui/sectionSpacing';
import { profile } from '@/content/profile';
import { ChevronUpIcon } from '@/components/ui/icons/ChevronUpIcon';
import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { getContent } from '@/i18n/getContent';

export function SiteFooter() {
  const { ui, meta } = getContent();

  return (
    <footer className={sectionSurfaceClassName}>
      <AtmosphereFill />
      <SectionFrame className={sectionPaddingCompactClassName}>
        <div className="text-label text-ink-muted grid grid-cols-1 items-center gap-y-3 gap-x-4 font-mono tracking-[0.08em] uppercase sm:grid-cols-[1fr_auto_1fr]">
          <p className="text-center sm:text-left">
            {profile.name}, <Fit inline>{meta.location}</Fit>
          </p>
          <FooterLocalTime
            label={ui.footerLocalTime}
            className="justify-self-center text-center"
          />
          <a
            href="#main"
            className="hover:text-ink inline-flex items-center justify-center gap-1.5 justify-self-center py-3 transition-colors sm:justify-self-end sm:text-right"
          >
            <Fit inline>{ui.backToTop}</Fit>
            <ChevronUpIcon className={inlineIconClassName} />
          </a>
        </div>
      </SectionFrame>
    </footer>
  );
}
