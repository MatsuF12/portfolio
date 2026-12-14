import type { Metadata } from 'next';
import { SkillsPage } from '@/components/pages/SkillsPage';
import { defaultLocale } from '@/i18n/locales';
import { buildSkillsMetadata } from '@/lib/seo';

export const metadata: Metadata = buildSkillsMetadata(defaultLocale);

export default function DefaultSkillsPage() {
  return <SkillsPage locale={defaultLocale} />;
}
