import { expect, test } from '@playwright/test';

for (const [label, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
] as const) {
  test.describe(`selected work stacking (${label})`, () => {
    test.use({ viewport });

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

      await page.evaluate(() =>
        window.scrollBy({ top: 350, behavior: 'instant' }),
      );
      await page.waitForTimeout(400);

      const topsAfter = await readSheetTops(page);
      expect(topsAfter[0]).toBeGreaterThanOrEqual(STICKY_TOP_MIN);
      expect(topsAfter[0]).toBeLessThanOrEqual(STICKY_TOP_MAX);
      expect(topsAfter[1]).toBeGreaterThan(topsAfter[0]);
    });

    test('keeps seigaiha pattern visible on stacked sheets', async ({
      page,
    }) => {
      await page.goto('/#work');
      await scrollToFirstSheetPin(page);
      await page.evaluate(() =>
        window.scrollBy({ top: 420, behavior: 'instant' }),
      );
      await page.waitForTimeout(300);

      const patternOpacity = await page
        .locator('#work article')
        .nth(1)
        .locator('[class*="fill"] svg, [class*="fill"] .waves')
        .first()
        .evaluate((el) => {
          const waves = el.closest('[aria-hidden]');
          if (!waves) return 0;
          const svg = waves.querySelector('svg, .waves');
          return svg
            ? Number.parseFloat(getComputedStyle(svg as Element).opacity)
            : 0;
        });

      expect(patternOpacity).toBeGreaterThan(0);
    });
  });
}

async function scrollToFirstSheetPin(page: import('@playwright/test').Page) {
  const first = page.locator('#work article').first();
  await first.scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const article = document.querySelector('#work article');
    if (!article) return;
    const header = Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue(
        '--header-height',
      ),
    );
    const targetTop =
      Number.isFinite(header) && header > 0 ? Math.round(header) : 76;
    window.scrollTo({
      top: article.getBoundingClientRect().top + window.scrollY - targetTop,
      behavior: 'instant',
    });
  });
  await expect
    .poll(() => readFirstSheetTop(page), { timeout: 5_000 })
    .toBeLessThanOrEqual(STICKY_TOP_MAX);
}

async function readFirstSheetTop(page: import('@playwright/test').Page) {
  return page.evaluate(() =>
    Math.round(
      document.querySelector('#work article')!.getBoundingClientRect().top,
    ),
  );
}

async function readSheetTops(page: import('@playwright/test').Page) {
  return page
    .locator('#work article')
    .evaluateAll((nodes) =>
      nodes.map((node) => Math.round(node.getBoundingClientRect().top)),
    );
}

const STICKY_TOP_MIN = 74;
const STICKY_TOP_MAX = 78;
