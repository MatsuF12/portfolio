import { expect, test } from '@playwright/test';

test.describe('hero structure lens', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('follows the pointer and keeps a visible ring while open', async ({
    page,
  }) => {
    await page.goto('/');

    const toggle = page.getByRole('button', { name: /show structure/i });
    const hero = toggle.locator('xpath=ancestor::section[1]');
    const overlay = toggle.locator('xpath=following-sibling::*[1]');

    const box = await hero.boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;

    const targetX = box.x + box.width * 0.55;
    const targetY = box.y + box.height * 0.45;

    await page.mouse.move(0, 0);
    await hero.hover({
      position: { x: box.width * 0.55, y: box.height * 0.45 },
    });
    await page.waitForTimeout(450);

    await expect
      .poll(() => overlay.evaluate((el) => el.dataset.tracking === 'true'))
      .toBe(true);

    const pointerAfterMove = await overlay.evaluate((el) => ({
      x: el.style.getPropertyValue('--pointer-x'),
      y: el.style.getPropertyValue('--pointer-y'),
    }));
    expect(pointerAfterMove.x).not.toBe('');
    expect(pointerAfterMove.y).not.toBe('');

    const trackTransform = await overlay
      .locator(':scope > div')
      .first()
      .evaluate((el) => getComputedStyle(el).transform);
    expect(trackTransform).not.toBe('none');

    const ring = await overlay
      .locator(':scope > div > div')
      .first()
      .evaluate((el) => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return {
          opacity: style.opacity,
          width: rect.width,
          height: rect.height,
        };
      });
    expect(Number(ring.opacity)).toBeGreaterThan(0.7);
    expect(ring.width).toBeGreaterThan(40);
    expect(ring.height).toBeGreaterThan(40);

    await page.mouse.move(targetX + 120, targetY + 80);
    await page.waitForTimeout(80);

    const moved = await overlay.evaluate((el) => ({
      x: el.style.getPropertyValue('--pointer-x'),
      y: el.style.getPropertyValue('--pointer-y'),
    }));
    expect(moved.x).not.toBe(pointerAfterMove.x);
    expect(moved.y).not.toBe(pointerAfterMove.y);
  });
});
