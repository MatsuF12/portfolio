import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { MatsuMark } from '@/components/logos/MatsuMark';
import { Container } from '@/components/ui/Container';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';
import { getHomePath } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { ChevronRightIcon } from '@/components/ui/icons/ChevronRightIcon';
import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { HeaderState } from './HeaderState.client';
import { LanguageSwitch } from './LanguageSwitch';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';

export function SiteHeader() {
  const { ui } = getContent();
  const homePath = getHomePath(getRequestLocale());

  return (
    <HeaderState>
      <AtmosphereFill inFixedHost />
      <Container className="flex items-center justify-between py-4">
        <a
          href={homePath}
          aria-label={profile.name}
          data-component="MatsuMark"
          className="text-ink"
        >
          <MatsuMark name={profile.name} />
        </a>
        <div className="flex items-center gap-4 lg:gap-6">
          <nav
            aria-label={ui.primaryNav}
            data-component="NavLinks"
            className="hidden lg:block"
          >
            <NavLinks className="flex gap-7" />
          </nav>
          <a
            href={`${homePath}#contact`}
            data-component="GetInTouch"
            className="text-label hidden items-center gap-1.5 px-1 py-3 font-mono tracking-[0.08em] uppercase underline-offset-4 hover:underline lg:inline-flex"
          >
            {ui.getInTouch}
            <ChevronRightIcon className={inlineIconClassName} />
          </a>
          <LanguageSwitch />
          <MobileMenu />
        </div>
      </Container>
    </HeaderState>
  );
}
