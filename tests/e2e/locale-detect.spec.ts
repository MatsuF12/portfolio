import { expect, test } from '@playwright/test';
import {
  LOCALE_COOKIE,
  SIMULATE_ACCEPT_LANGUAGE_HEADER,
} from '@/i18n/detectLocale';

test.describe('locale auto-detection', () => {
  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
  });

  test('redirects to pt-br when Accept-Language is simulated as Brazilian Portuguese', async ({
    page,
  }) => {
    await page.setExtraHTTPHeaders({
      [SIMULATE_ACCEPT_LANGUAGE_HEADER]: 'pt-BR,en;q=0.8',
    });
    await page.goto('/');
    await expect(page).toHaveURL(/\/pt-br$/);
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === LOCALE_COOKIE)?.value).toBe('pt-br');
  });

  test('redirects to Spanish for es-ES', async ({ page }) => {
    await page.setExtraHTTPHeaders({
      [SIMULATE_ACCEPT_LANGUAGE_HEADER]: 'es-ES,en;q=0.5',
    });
    await page.goto('/');
    await expect(page).toHaveURL(/\/es$/);
  });

  test('stays on English when the language is unsupported', async ({
    page,
  }) => {
    await page.setExtraHTTPHeaders({
      [SIMULATE_ACCEPT_LANGUAGE_HEADER]: 'ja,ko;q=0.8',
    });
    await page.goto('/');
    await expect(page).toHaveURL((url) => url.pathname === '/');
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === LOCALE_COOKIE)?.value).toBe('en');
  });

  test('explicit English choice overrides a saved non-English cookie', async ({
    page,
  }) => {
    await page.setExtraHTTPHeaders({
      [SIMULATE_ACCEPT_LANGUAGE_HEADER]: 'pt-BR',
    });
    await page.goto('/');
    await expect(page).toHaveURL(/\/pt-br$/);

    await page.goto('/?set-locale=en');
    await expect(page).toHaveURL((url) => url.pathname === '/');
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === LOCALE_COOKIE)?.value).toBe('en');
  });
});
