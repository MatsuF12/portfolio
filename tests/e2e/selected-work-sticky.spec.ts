import { expect, test } from '@playwright/test';

test.describe('selected work stacking', () => {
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

    await scrollToFirstSheetPin(page);
    await page.waitForTimeout(400);

    const pinnedTop = await readFirstSheetTop(page);
    expect(pinnedTop).toBeGreaterThanOrEqual(STICKY_TOP_MIN);
    expect(pinnedTop).toBeLessThanOrEqual(STICKY_TOP_MAX);

    await page.evaluate(() => window.scrollBy({ top: 350, behavior: 'instant' }));
    await page.waitForTimeout(400);

    const topsAfter = await readSheetTops(page);
    expect(topsAfter[0]).toBeGreaterThanOrEqual(STICKY_TOP_MIN);
    expect(topsAfter[0]).toBeLessThanOrEqual(STICKY_TOP_MAX);
    expect(topsAfter[1]).toBeGreaterThan(topsAfter[0]);
  });

  test.use({ viewport: { width: 1440, height: 900 } });
});

async function scrollToFirstSheetPin(page: import('@playwright/test').Page) {
  await page.evaluate(() => {
    const article = document.querySelector('#work article');
    if (!article) return;
    window.scrollTo({
      top: article.getBoundingClientRect().top + window.scrollY - 76,
      behavior: 'instant',
    });
  });
}

async function readFirstSheetTop(page: import('@playwright/test').Page) {
  return page.evaluate(
    () =>
      Math.round(
        document.querySelector('#work article')!.getBoundingClientRect().top,
      ),
  );
}

async function readSheetTops(page: import('@playwright/test').Page) {
  return page.locator('#work article').evaluateAll((nodes) =>
    nodes.map((node) => Math.round(node.getBoundingClientRect().top)),
  );
}

const STICKY_TOP_MIN = 74;
const STICKY_TOP_MAX = 78;