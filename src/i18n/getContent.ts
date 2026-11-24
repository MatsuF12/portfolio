import { en } from '@/content/en/content';
import { es } from '@/content/es/content';
import { ptBr } from '@/content/pt-br/content';
import type { Content } from '@/types/content';
import type { Locale } from './locales';
import { getRequestLocale } from './requestLocale';

const contentByLocale: Record<Locale, Content> = {
  en,
  'pt-br': ptBr,
  es,
};

/** Copy for a locale. Without an argument, the locale of the current render. */
export function getContent(locale: Locale = getRequestLocale()): Content {
  return contentByLocale[locale];
}
