import { expect, test } from '@playwright/test';

test.describe('scroll-driven motion', () => {
  test('reveals a section title after the section enters the viewport', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const performanceTitle = page.locator('#performance-title');
    await performanceTitle.scrollIntoViewIfNeeded();
    await expect(performanceTitle).toBeVisible();
    await expect(performanceTitle).not.toBeEmpty();
  });
});
