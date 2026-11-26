import { describe, expect, it } from 'vitest';
import {
  buildMetadata,
  buildPersonJsonLd,
  formatExperienceImageAlt,
} from '@/lib/seo';

describe('buildMetadata', () => {
  it('exposes title, description, OG image, and Twitter card', () => {
    const metadata = buildMetadata('en');

    expect(metadata.title).toContain('Matsu');
    expect(metadata.description).toContain('React');
    expect(metadata.openGraph?.images).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          url: 'https://matsuf.dev/og/social.jpg',
          type: 'image/jpeg',
          alt: expect.stringContaining('Matsu'),
        }),
      ]),
    );
    expect(metadata.openGraph?.url).toBe('https://matsuf.dev/');
    expect(metadata.twitter).toMatchObject({
      card: 'summary_large_image',
    });
  });
});

describe('buildPersonJsonLd', () => {
  it('escapes angle brackets for safe script embedding', () => {
    const json = buildPersonJsonLd();
    expect(json).not.toContain('<');
    expect(JSON.parse(json.replace(/\\u003c/g, '<'))).toMatchObject({
      '@type': 'Person',
      name: 'Fabio Matsumoto',
    });
  });
});

describe('formatExperienceImageAlt', () => {
  it('replaces the company placeholder', () => {
    expect(
      formatExperienceImageAlt('{company} homepage preview', 'Workana'),
    ).toBe('Workana homepage preview');
  });
});
