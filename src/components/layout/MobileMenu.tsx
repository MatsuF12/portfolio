import { ChevronRightIcon } from '@/components/ui/icons/ChevronRightIcon';
import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { profile } from '@/content/profile';
import { cn } from '@/lib/cn';
import { getContent } from '@/i18n/getContent';
import { getHomePath } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { NavLinks } from './NavLinks';

export function MobileMenu() {
  const { ui } = getContent();
  const homePath = getHomePath(getRequestLocale());

  return (
    <details className="group lg:hidden">
      <summary className="text-label flex min-h-11 cursor-pointer list-none items-center px-1 font-mono tracking-[0.08em] uppercase [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">{ui.menu}</span>
        <span className="hidden group-open:inline">{ui.close}</span>
      </summary>
      <div className="bg-canvas border-line fixed inset-0 top-[var(--header-height)] z-40 flex flex-col border-t px-6 py-8">
        <NavLinks className="text-2xl normal-case" />
        <a
          href={`${homePath}#contact`}
          className="font-display mt-auto inline-flex items-center gap-2 text-3xl font-bold tracking-tight"
        >
          {ui.getInTouch}
          <ChevronRightIcon className={cn(inlineIconClassName, 'size-4')} />
        </a>
        <p className="text-label text-ink-muted mt-3 font-mono">
          {profile.links.find(({ id }) => id === 'email')?.display}
        </p>
      </div>
    </details>
  );
}
