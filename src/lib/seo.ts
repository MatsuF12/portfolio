import type { Metadata } from 'next';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { getContent } from '@/i18n/getContent';
import { localeInfo, locales, type Locale } from '@/i18n/locales';

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  const { path, openGraph } = localeInfo[locale];
  const pageUrl = new URL(path, site.url).toString();
  const ogImageUrl = new URL(site.ogImage.path, site.url).toString();

  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    keywords: [...meta.keywords],
    applicationName: profile.name,
    authors: [{ name: profile.fullName, url: site.url }],
    creator: profile.fullName,
    robots: { index: true, follow: true },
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
      url: pageUrl,
      title: meta.title,
      description: meta.description,
      locale: openGraph,
      siteName: `${profile.name} · ${profile.fullName}`,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: site.ogImage.width,
          height: site.ogImage.height,
          type: 'image/jpeg',
          alt: meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [{ url: ogImageUrl, alt: meta.ogImageAlt }],
    },
    other: {
      'og:image:width': String(site.ogImage.width),
      'og:image:height': String(site.ogImage.height),
    },
  };
}

export function buildPersonJsonLd(): string {
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    description:
      'Senior full-stack engineer in São Paulo — React, Next.js, design systems, e-commerce and production performance.',
    url: site.url,
    address: { '@type': 'PostalAddress', addressLocality: profile.location },
    worksFor: { '@type': 'Organization', name: 'Stefanini Group' },
    knowsAbout: [
      'React',
      'Next.js',
      'TypeScript',
      'Design Systems',
      'E-commerce',
      'Frontend Performance',
      'Frontend Architecture',
      'Technical Leadership',
    ],
    knowsLanguage: ['en', 'pt-BR', 'es'],
    sameAs: profile.links
      .filter(({ id }) => id === 'linkedin' || id === 'github')
      .map(({ href }) => href),
  };

  return JSON.stringify(payload).replace(/</g, '\\u003c');
}

export function formatExperienceImageAlt(
  template: string,
  companyName: string,
): string {
  return template.replaceAll('{company}', companyName);
}
