import { describe, expect, it } from 'vitest';
import {
  defaultLocale,
  getHomePath,
  isLocale,
  localeInfo,
  locales,
} from '@/i18n/locales';

describe('locales', () => {
  it('exposes English, Brazilian Portuguese, and Spanish in a fixed order', () => {
    expect(locales).toEqual(['en', 'pt-br', 'es']);
    expect(defaultLocale).toBe('en');
  });

  it('maps each locale to a unique URL path and switcher code', () => {
    expect(localeInfo.en.path).toBe('/');
    expect(localeInfo['pt-br'].path).toBe('/pt-br');
    expect(localeInfo.es.path).toBe('/es');
    expect(localeInfo.es.code).toBe('ES');
  });

  it('returns the home path for each locale', () => {
    expect(getHomePath('en')).toBe('/');
    expect(getHomePath('pt-br')).toBe('/pt-br');
    expect(getHomePath('es')).toBe('/es');
  });

  it('accepts only known locale strings', () => {
    expect(isLocale('es')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('fr')).toBe(false);
  });
});
