import { navigation } from '@/content/navigation';
import { getContent } from '@/i18n/getContent';
import { getHomePath } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';

export function NavLinks({ className }: { className?: string }) {
  const { ui } = getContent();
  const locale = getRequestLocale();
  const homePath = getHomePath(locale);

  return (
    <ul
      className={cn(
        'text-label font-mono tracking-[0.08em] uppercase',
        className,
      )}
    >
      {navigation.map(({ id, href }) => {
        // Section links point at the home page, so they must carry the
        // locale home path — a bare `#about` does nothing on /skills.
        const resolvedHref =
          id === 'skills' && locale !== 'en'
            ? `/${locale}/skills`
            : href.startsWith('#')
              ? `${homePath}${href}`
              : href;

        return (
          <li key={id}>
            <a
              href={resolvedHref}
              className="text-ink-muted hover:text-ink block py-3 transition-colors"
            >
              {ui.nav[id]}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
