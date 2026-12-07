import { expect, test } from '@playwright/test';

// Header links must take the user to the home page at the matching section,
// even when clicked from another page such as /skills, where a bare `#about`
// anchor would point at nothing.
test.describe('header navigation from another page', () => {
  test('pt-br: Sobre from /pt-br/skills lands on the home about section', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/pt-br/skills');

    await page
      .getByRole('navigation', { name: 'Principal' })
      .getByRole('link', { name: 'Sobre', exact: true })
      .click();

    await expect(page).toHaveURL(/\/pt-br#about$/);
    await expect(page.locator('#about')).toBeInViewport();
  });

  test('en: Contact from /skills lands on the home contact section', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/skills');

    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Contact', exact: true })
      .click();

    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator('#contact')).toBeInViewport();
  });

  test('pt-br: logo and Fale comigo from /pt-br/skills go home', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/pt-br/skills');

    await page.getByRole('banner').getByRole('link', { name: 'Matsu' }).click();
    await expect(page).toHaveURL(/\/pt-br\/?$/);
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeLessThan(50);

    await page.goto('/pt-br/skills');
    await page
      .getByRole('banner')
      .getByRole('link', { name: 'Fale comigo' })
      .click();
    await expect(page).toHaveURL(/\/pt-br#contact$/);
    await expect(page.locator('#contact')).toBeInViewport();
  });
});
