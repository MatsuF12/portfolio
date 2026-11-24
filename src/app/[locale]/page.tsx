import { notFound } from 'next/navigation';
import { HomePage } from '@/components/pages/HomePage';
import { defaultLocale, isLocale } from '@/i18n/locales';

interface LocalePageProps {
  readonly params: Promise<{ locale: string }>;
}

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) notFound();

  return <HomePage locale={locale} />;
}
