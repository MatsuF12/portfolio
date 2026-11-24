import type { ReactNode } from 'react';
import { Grain } from '@/components/atmosphere/grain/Grain';
import { localeInfo, type Locale } from '@/i18n/locales';
import { buildPersonJsonLd } from '@/lib/seo';
import { fontVariables } from '@/styles/fonts';
import '@/styles/globals.css';

interface DocumentProps {
  readonly locale: Locale;
  readonly children: ReactNode;
}

/** The html shell shared by the root layout of every language. */
export function Document({ locale, children }: DocumentProps) {
  return (
    <html lang={localeInfo[locale].htmlLang} className={fontVariables}>
      <body className="bg-canvas text-ink font-body antialiased">
        {children}
        <Grain />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: buildPersonJsonLd() }}
        />
      </body>
    </html>
  );
}
