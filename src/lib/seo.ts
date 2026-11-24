import type { Metadata } from 'next';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { getContent } from '@/i18n/getContent';
import { localeInfo, locales, type Locale } from '@/i18n/locales';

/** Page metadata for a locale, with links to the other languages. */
export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  const { path, openGraph } = localeInfo[locale];

  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(
          locales.map((other) => [
            localeInfo[other].htmlLang,
            localeInfo[other].path,
          ]),
        ),
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      url: path,
      title: meta.title,
      description: meta.description,
      locale: openGraph,
    },
  };
}

/** schema.org description of the site owner, rendered as JSON-LD. */
export function buildPersonJsonLd(): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    url: site.url,
    address: { '@type': 'PostalAddress', addressLocality: profile.location },
    sameAs: profile.links
      .filter(({ id }) => id === 'linkedin' || id === 'github')
      .map(({ href }) => href),
  });
}
