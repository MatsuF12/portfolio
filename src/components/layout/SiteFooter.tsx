import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { Fit } from '@/components/ui/Fit';
import { SectionFrame, sectionSurfaceClassName } from '@/components/ui/Section';
import { sectionPaddingCompactClassName } from '@/components/ui/sectionSpacing';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';

export function SiteFooter() {
  const { ui, meta } = getContent();

  return (
    <footer className={sectionSurfaceClassName}>
      <AtmosphereFill />
      <SectionFrame className={sectionPaddingCompactClassName}>
        <div className="text-label text-ink-muted flex flex-wrap items-center justify-between gap-4 font-mono tracking-[0.08em] uppercase">
          <p>
            {profile.name}, <Fit inline>{meta.location}</Fit>
          </p>
          <a
            href="#main"
            className="hover:text-ink py-3 text-right transition-colors"
          >
            <Fit inline>{ui.backToTop}</Fit>
          </a>
        </div>
      </SectionFrame>
    </footer>
  );
}
