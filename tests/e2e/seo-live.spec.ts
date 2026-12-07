import { expect, test } from '@playwright/test';

const LOCALES = [
  { path: '/', name: 'Fabio Matsumoto' },
  { path: '/pt-br', name: 'Fabio Matsumoto' },
  { path: '/es', name: 'Fabio Matsumoto' },
];

for (const { path, name } of LOCALES) {
  test(`live SEO on ${path}: title, H1, JSON-LD, canonical and hreflang`, async ({
    page,
  }) => {
    await page.goto(path);

    await expect(page).toHaveTitle(new RegExp(name));
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toContainText(name);

    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .innerText();
    const payload = JSON.parse(jsonLd);
    expect(payload['@type']).toBe('Person');
    expect(payload.name).toBe(name);

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    const alternates = await page.locator('link[rel="alternate"]').count();
    expect(alternates).toBeGreaterThanOrEqual(3);
  });
}
