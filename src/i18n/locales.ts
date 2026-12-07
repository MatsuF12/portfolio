export const locales = ['en', 'pt-br', 'es'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

interface LocaleInfo {
  readonly path: string;
  readonly htmlLang: string;
  readonly openGraph: string;

  readonly code: string;

  readonly name: string;
}

export const localeInfo = {
  en: {
    path: '/',
    htmlLang: 'en-US',
    openGraph: 'en_US',
    code: 'EN',
    name: 'English',
  },
  'pt-br': {
    path: '/pt-br',
    htmlLang: 'pt-BR',
    openGraph: 'pt_BR',
    code: 'PT',
    name: 'Português',
  },
  es: {
    path: '/es',
    htmlLang: 'es',
    openGraph: 'es_ES',
    code: 'ES',
    name: 'Español',
  },
} as const satisfies Record<Locale, LocaleInfo>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getHomePath(locale: Locale): string {
  return localeInfo[locale].path;
}
