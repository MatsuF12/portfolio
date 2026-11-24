import { defaultLocale, type Locale } from './locales';

export function resolveLocaleFromAcceptLanguage(
  acceptLanguage: string | null | undefined,
): Locale {
  try {
    return pickLocaleFromAcceptLanguage(acceptLanguage);
  } catch {
    return defaultLocale;
  }
}

function pickLocaleFromAcceptLanguage(
  acceptLanguage: string | null | undefined,
): Locale {
  if (!acceptLanguage?.trim()) return defaultLocale;

  const candidates = acceptLanguage
    .split(',')
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(';');
      const tag = rawTag.trim().toLowerCase();
      const qParam = params
        .map((p) => p.trim())
        .find((p) => p.startsWith('q='));
      const q = qParam ? Number.parseFloat(qParam.slice(2)) : 1;
      return { tag, q: Number.isFinite(q) ? q : 0 };
    })
    .filter(({ tag, q }) => tag.length > 0 && q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of candidates) {
    const locale = tagToLocale(tag);
    if (locale) return locale;
  }

  return defaultLocale;
}

function tagToLocale(tag: string): Locale | null {
  if (tag === 'pt-br' || tag === 'pt') return 'pt-br';
  if (tag.startsWith('pt-')) return 'pt-br';
  if (tag === 'es' || tag.startsWith('es-')) return 'es';
  if (tag === 'en' || tag.startsWith('en-')) return 'en';
  return null;
}

export const LOCALE_COOKIE = 'portfolio-locale';
export const SET_LOCALE_PARAM = 'set-locale';
export const SIMULATE_ACCEPT_LANGUAGE_HEADER =
  'x-portfolio-simulate-accept-language';
export const SIMULATE_ACCEPT_LANGUAGE_PARAM = 'simulate-accept-language';
