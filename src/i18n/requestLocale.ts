import { cache } from 'react';
import { defaultLocale, type Locale } from './locales';

/**
 * The locale of the page being rendered. React's `cache` gives one holder per
 * server render, so the route sets it once and Server Components read it
 * without every one of them taking a `locale` prop.
 */
const holder = cache(() => ({ locale: defaultLocale }));

export function setRequestLocale(locale: Locale): void {
  holder().locale = locale;
}

export function getRequestLocale(): Locale {
  return holder().locale;
}
