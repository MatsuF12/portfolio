import { expect, test } from '@playwright/test';

const sections = [
  { id: 'companies' },
  { id: 'about' },
  { id: 'performance' },
  { id: 'experience' },
  { id: 'work' },
  { id: 'stack' },
  { id: 'contact' },
] as const;

test.describe('home page sections', () => {
  for (const localePath of ['/', '/pt-br', '/es'] as const) {
    test(`exposes every main section on ${localePath}`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(localePath);

      for (const { id } of sections) {
        const section = page.locator(`#${id}`);
        await section.scrollIntoViewIfNeeded();
        await expect(section).toBeVisible();
      }
    });
  }
});