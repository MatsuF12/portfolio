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

      const viewportWidth = page.viewportSize()?.width ?? 1440;
      for (let index = 0; index < lines.length; index += 1) {
        const row = heading.locator('[class*="lineInner"]').nth(index);
        await expect(row).toBeVisible();
        const box = await row.boundingBox();
        expect(box).not.toBeNull();
        if (!box) return;
        expect(box.x + box.width).toBeLessThanOrEqual(viewportWidth + 1);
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
