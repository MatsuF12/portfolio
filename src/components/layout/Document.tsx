import type { ReactNode } from 'react';
import { AtmosphereBackdrop } from '@/components/atmosphere/AtmosphereFill';
import { FULL_PAGE_SEIGAIHA } from '@/config/atmosphere';
import { localeInfo, type Locale } from '@/i18n/locales';
import { buildPersonJsonLd } from '@/lib/seo';
import { ScrollToTopOnPathname } from '@/components/layout/ScrollToTopOnPathname.client';
import { fontVariables } from '@/styles/fonts';
import '@/styles/globals.css';

interface DocumentProps {
  readonly locale: Locale;
  readonly children: ReactNode;
}

/** The html shell shared by the root layout of every language. */
export function Document({ locale, children }: DocumentProps) {
  return (
    <html
      lang={localeInfo[locale].htmlLang}
      className={fontVariables}
      data-full-seigaiha={FULL_PAGE_SEIGAIHA || undefined}
    >
      <body className="text-ink font-body antialiased">
        <ScrollToTopOnPathname />
        <AtmosphereBackdrop />
        <div className="relative z-[1]">{children}</div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: buildPersonJsonLd() }}
        />
      </body>
    </html>
  );
}
