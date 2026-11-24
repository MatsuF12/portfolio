import { expect, test } from '@playwright/test';

test.describe('locale navigation scroll position', () => {
  test('resets scroll to the top when switching from pt-br to es', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/pt-br');
    await scrollToPageEnd(page);

    await page.getByRole('link', { name: 'ES' }).click();
    await expect(page).toHaveURL('/es');
    await expectScrollNearTop(page);
  });

  test('lands at the top when switching between default and localized routes', async ({
    page,
  }) => {
    await page.goto('/');
    await scrollToPageEnd(page);
    await page.getByRole('link', { name: 'PT' }).click();
    await expect(page).toHaveURL('/pt-br');
    await expectScrollNearTop(page);
  });
});

async function scrollToPageEnd(page: import('@playwright/test').Page) {
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
}

async function expectScrollNearTop(page: import('@playwright/test').Page) {
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeLessThan(MAX_SCROLL_Y_AFTER_LOCALE_SWITCH);
}

const MAX_SCROLL_Y_AFTER_LOCALE_SWITCH = 50;
