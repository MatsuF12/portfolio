import { describe, expect, it } from 'vitest';
import { resolveLocaleFromAcceptLanguage } from '@/i18n/detectLocale';
import { defaultLocale } from '@/i18n/locales';

describe('resolveLocaleFromAcceptLanguage', () => {
  it('falls back to English when the header is missing or empty', () => {
    expect(resolveLocaleFromAcceptLanguage(null)).toBe(defaultLocale);
    expect(resolveLocaleFromAcceptLanguage(undefined)).toBe(defaultLocale);
    expect(resolveLocaleFromAcceptLanguage('')).toBe(defaultLocale);
    expect(resolveLocaleFromAcceptLanguage('   ')).toBe(defaultLocale);
  });

  it('falls back to English for unsupported languages', () => {
    expect(resolveLocaleFromAcceptLanguage('ja')).toBe(defaultLocale);
    expect(resolveLocaleFromAcceptLanguage('de-DE,fr;q=0.8')).toBe(
      defaultLocale,
    );
  });

  it('falls back to English when parsing throws', () => {
    expect(resolveLocaleFromAcceptLanguage(';;;;')).toBe(defaultLocale);
  });

  it('maps browser languages to portfolio locales', () => {
    expect(resolveLocaleFromAcceptLanguage('pt-BR,pt;q=0.9,en;q=0.8')).toBe(
      'pt-br',
    );
    expect(resolveLocaleFromAcceptLanguage('es-ES,es;q=0.9')).toBe('es');
    expect(resolveLocaleFromAcceptLanguage('en-US,en;q=0.9')).toBe('en');
  });

  it('respects quality values in Accept-Language', () => {
    expect(resolveLocaleFromAcceptLanguage('en;q=0.5,pt-BR;q=0.9')).toBe(
      'pt-br',
    );
  });
});
