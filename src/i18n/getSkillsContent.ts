import { skills as en } from '@/content/en/skills';
import { skills as es } from '@/content/es/skills';
import { skills as ptBr } from '@/content/pt-br/skills';
import type { Locale } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import type { SkillsContent } from '@/types/skills';

const skillsByLocale: Record<Locale, SkillsContent> = {
  en,
  'pt-br': ptBr,
  es,
};

export function getSkillsContent(
  locale: Locale = getRequestLocale(),
): SkillsContent {
  return skillsByLocale[locale];
}
