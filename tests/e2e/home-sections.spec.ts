import { expect, test } from '@playwright/test';

registerHomeSectionTests();

function registerHomeSectionTests() {
  test.describe('home page sections', () => {
    for (const localePath of localePaths()) {
      test(`exposes every main section on ${localePath}`, async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.goto(localePath);

        for (const { id } of mainSections()) {
          const section = page.locator(`#${id}`);
          await section.scrollIntoViewIfNeeded();
          await expect(section).toBeVisible();
        }
      });
    }
  });
}

function localePaths(): readonly string[] {
  return ['/', '/pt-br', '/es'];
}

function mainSections(): ReadonlyArray<{ readonly id: string }> {
  return [
    { id: 'companies' },
    { id: 'about' },
    { id: 'performance' },
    { id: 'experience' },
    { id: 'work' },
    { id: 'stack' },
    { id: 'contact' },
  ];
}
