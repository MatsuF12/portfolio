import { SectionSeigaihaWash } from '@/components/atmosphere/seigaiha/SectionSeigaihaWash';
import { SectionFrame } from '@/components/ui/Section';
import styles from '@/components/ui/section.module.css';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';

export function SiteFooter() {
  const { ui, meta } = getContent();

  return (
    <footer className={styles.section}>
      <SectionSeigaihaWash />
      <SectionFrame className="py-8 md:py-8">
        <div className="text-label text-ink-muted flex flex-wrap items-center justify-between gap-4 font-mono tracking-[0.08em] uppercase">
          <p>
            {profile.name}, {meta.location}
          </p>
          <a href="#main" className="hover:text-ink py-3 transition-colors">
            {ui.backToTop}
          </a>
        </div>
      </SectionFrame>
    </footer>
  );
}
