import Link from 'next/link';
import { SET_LOCALE_PARAM } from '@/i18n/detectLocale';
import { getContent } from '@/i18n/getContent';
import { localeInfo, locales } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';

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
                href={`${path}?${SET_LOCALE_PARAM}=${locale}`}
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
