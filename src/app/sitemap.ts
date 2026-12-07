import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { localeInfo, locales } from '@/i18n/locales';

export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: new URL(localeInfo[locale].path, site.url).toString(),
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: locale === 'en' ? 1 : 0.8,
  }));
  const skillsPaths: Record<(typeof locales)[number], string> = {
    en: '/skills',
    'pt-br': '/pt-br/skills',
    es: '/es/skills',
  };
  const skills: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: new URL(skillsPaths[locale], site.url).toString(),
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
  return [...home, ...skills];
}
