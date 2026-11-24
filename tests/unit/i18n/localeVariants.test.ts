import { describe, expect, it } from 'vitest';
import { otherLocaleVariants } from '@/i18n/localeVariants';

describe('otherLocaleVariants', () => {
  it('returns the other two locales for copy indexed from the content tree', () => {
    const variants = otherLocaleVariants('en', 'Fast interfaces,');
    expect(variants).toEqual(['Interfaces rápidas,', 'Interfaces rápidas,']);
  });

  it('falls back to the source text when the string is not in the content index', () => {
    expect(otherLocaleVariants('en', 'texto inexistente')).toEqual([
      'texto inexistente',
      'texto inexistente',
    ]);
  });

  it('returns headline line siblings for Spanish', () => {
    expect(otherLocaleVariants('es', 'y los sistemas')).toEqual([
      'and the systems',
      'e os sistemas',
    ]);
  });
});
