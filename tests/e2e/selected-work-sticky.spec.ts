import { expect, test } from '@playwright/test';

test.describe('selected work stacking', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('pins the first project sheet under the header while scrolling', async ({
    page,
  }) => {
    await page.goto('/');

    await expect
      .poll(() =>
        page
          .locator('#work article')
          .first()
          .evaluate((el) => getComputedStyle(el).position),
      )
      .toBe('sticky');

    await page.evaluate(() => {
      const article = document.querySelector('#work article');
      if (!article) return;
      window.scrollTo({
        top: article.getBoundingClientRect().top + window.scrollY - 76,
        behavior: 'instant',
      });
    });
    await page.waitForTimeout(400);

    const pinnedTop = await page.evaluate(
      () =>
        Math.round(
          document.querySelector('#work article')!.getBoundingClientRect().top,
        ),
    );
    expect(pinnedTop).toBeGreaterThanOrEqual(74);
    expect(pinnedTop).toBeLessThanOrEqual(78);

    await page.evaluate(() => window.scrollBy({ top: 350, behavior: 'instant' }));
    await page.waitForTimeout(400);

    const topsAfter = await page
      .locator('#work article')
      .evaluateAll((nodes) =>
        nodes.map((node) => Math.round(node.getBoundingClientRect().top)),
      );

    expect(topsAfter[0]).toBeGreaterThanOrEqual(74);
    expect(topsAfter[0]).toBeLessThanOrEqual(78);
    expect(topsAfter[1]).toBeGreaterThan(topsAfter[0]);
  });
});