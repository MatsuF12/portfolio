import Link from 'next/link';
import { getContent } from '@/i18n/getContent';
import { localeInfo, locales } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';

/** Links to the same page in each language, with the current one marked. */
export function LanguageSwitch({ className }: { className?: string }) {
  const current = getRequestLocale();
  const { ui } = getContent();

  return (
    <nav
      aria-label={ui.language}
      data-component="LanguageSwitch"
      className={className}
    >
      <ul className="text-label flex font-mono tracking-[0.08em]">
        {locales.map((locale) => {
          const { path, htmlLang, code, name } = localeInfo[locale];
          const isCurrent = locale === current;

          return (
            <li key={locale}>
              <Link
                href={path}
                // Each language is a full page load, so there is nothing
                // worth fetching ahead of the click.
                prefetch={false}
                hrefLang={htmlLang}
                lang={htmlLang}
                title={name}
                aria-current={isCurrent ? 'true' : undefined}
                className={cn(
                  'block px-1.5 py-3 underline-offset-4 transition-colors',
                  isCurrent
                    ? 'text-ink underline'
                    : 'text-ink-muted hover:text-ink',
                )}
              >
                {code}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
