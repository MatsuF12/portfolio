import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { localeInfo, locales } from '@/i18n/locales';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: new URL(localeInfo[locale].path, site.url).toString(),
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: locale === 'en' ? 1 : 0.8,
  }));
}
