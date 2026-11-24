import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SkipLink } from '@/components/layout/SkipLink';
import { About } from '@/components/sections/about/About';
import { CompanyLogoMarquee } from '@/components/sections/company-marquee/CompanyLogoMarquee';
import { Contact } from '@/components/sections/contact/Contact';
import { Experience } from '@/components/sections/experience/Experience';
import { TechnicalExpertise } from '@/components/sections/expertise/TechnicalExpertise';
import { Hero } from '@/components/sections/hero/Hero';
import { Performance } from '@/components/sections/performance/Performance';
import { SelectedProjects } from '@/components/sections/projects/SelectedProjects';
import { ContactCta } from '@/components/ui/ContactCta';
import { getContent } from '@/i18n/getContent';
import type { Locale } from '@/i18n/locales';
import { setRequestLocale } from '@/i18n/requestLocale';

/** The whole page. Every language renders this with its own locale. */
export function HomePage({ locale }: { readonly locale: Locale }) {
  setRequestLocale(locale);
  const { contact } = getContent(locale);

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <Hero />
        <CompanyLogoMarquee />
        <About />
        <Performance />
        <ContactCta text={contact.prompts.afterPerformance} />
        <Experience />
        <SelectedProjects />
        <ContactCta text={contact.prompts.afterWork} />
        <TechnicalExpertise />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
