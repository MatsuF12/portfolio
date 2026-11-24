import { describe, expect, it } from 'vitest';
import { defaultLocale } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';

describe('requestLocale', () => {
  it('exposes the default locale before a page render assigns one', () => {
    expect(getRequestLocale()).toBe(defaultLocale);
  });
});
