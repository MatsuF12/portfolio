import { cache } from 'react';
import { defaultLocale, type Locale } from './locales';

const holder = cache(() => ({ locale: defaultLocale }));

export function setRequestLocale(locale: Locale): void {
  holder().locale = locale;
}

export function getRequestLocale(): Locale {
  return holder().locale;
}
