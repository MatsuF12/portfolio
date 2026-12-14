import { expect, test } from '@playwright/test';

const LOCALES = [
  { path: '/skills', heading: 'Skills I build and share.' },
  { path: '/pt-br/skills', heading: 'Skills que eu crio e compartilho.' },
  { path: '/es/skills', heading: 'Skills que creo y comparto.' },
];

for (const { path, heading } of LOCALES) {
  test(`skills page on ${path}: title, H1, canonical and repo link`, async ({
    page,
  }) => {
    await page.goto(path);

    await expect(page).toHaveTitle(/Fabio Matsumoto.*Skills/);
    await expect(
      page.getByRole('heading', { level: 1, name: heading }),
    ).toBeVisible();

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute(
      'href',
      new RegExp(`${path.replace('/', '\\/')}$`),
    );
    const alternates = await page.locator('link[rel="alternate"]').count();
    expect(alternates).toBeGreaterThanOrEqual(3);

    await expect(
      page.getByRole('link', {
        name: /View on GitHub|Ver no GitHub|Ver en GitHub/,
      }),
    ).toHaveAttribute(
      'href',
      'https://github.com/MatsuF12/skill-explanation-in-video',
    );

    await expect(page.getByRole('button', { name: /Copy|Copiar/ })).toHaveCount(
      2,
    );
  });
}
