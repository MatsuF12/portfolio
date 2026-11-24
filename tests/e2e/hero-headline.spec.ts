import { expect, test } from '@playwright/test';

registerHeroHeadlineTests();

function registerHeroHeadlineTests() {
  for (const [path, lines] of Object.entries(headlineByLocale())) {
    test(`hero headline keeps intentional line breaks on ${path}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(path);

      const heading = page.getByRole('heading', { level: 1 });
      await expect(heading).toBeVisible();

      for (const line of lines) {
        await expect(heading.getByText(line, { exact: true })).toBeVisible();
      }

      await expect(heading.locator('.locale-fit')).toHaveCount(0);
    });
  }
}

function headlineByLocale(): Record<string, string[]> {
  return {
    '/': ['Fast interfaces,', 'and the systems', 'behind them.'],
    '/pt-br': ['Interfaces rápidas,', 'e os sistemas', 'por trás delas.'],
    '/es': ['Interfaces rápidas,', 'y los sistemas', 'detrás de ellas.'],
  };
}