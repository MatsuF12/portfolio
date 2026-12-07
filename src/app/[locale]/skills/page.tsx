import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SkillsPage } from '@/components/pages/SkillsPage';
import { defaultLocale, isLocale, locales } from '@/i18n/locales';
import { buildSkillsMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return locales
    .filter((locale) => locale !== defaultLocale)
    .map((locale) => ({ locale }));
}

interface LocaleSkillsPageProps {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: LocaleSkillsPageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? buildSkillsMetadata(locale) : {};
}

export default async function LocaleSkillsPage({
  params,
}: LocaleSkillsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) notFound();

  return <SkillsPage locale={locale} />;
}
