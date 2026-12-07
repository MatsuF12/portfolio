/**
 * Visual audit for the continuous-improvement agent.
 *
 * Captures hero + full-page screenshots of every locale on desktop and
 * mobile, plus the live title/H1 of each page, into a dated folder that
 * can be committed on the agent's PR branch:
 * `docs/audit/<YYYY-MM-DD>/`.
 *
 * Usage:
 *   AUDIT_BASE_URL=https://matsuf.dev pnpm audit:visual
 *   AUDIT_BASE_URL=http://localhost:3000 pnpm audit:visual
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const BASE = process.env.AUDIT_BASE_URL ?? 'https://matsuf.dev';
const DATE = new Date().toISOString().slice(0, 10);
const OUT = path.join(process.cwd(), 'docs', 'audit', DATE);

const LOCALES = [
  { id: 'en', path: '/' },
  { id: 'pt-br', path: '/pt-br' },
  { id: 'es', path: '/es' },
];

const VIEWPORTS = [
  { id: 'desktop', width: 1440, height: 900 },
  { id: 'mobile', width: 390, height: 844 },
];

async function capture(page, locale, viewport) {
  await page.setViewportSize({
    width: viewport.width,
    height: viewport.height,
  });
  await page.goto(`${BASE}${locale.path}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const hero = path.join(OUT, `hero-${locale.id}-${viewport.id}.png`);
  await page.screenshot({ path: hero });

  const title = await page.title();
  const h1 = await page
    .locator('h1')
    .first()
    .innerText()
    .catch(() => '');

  return { locale: locale.id, viewport: viewport.id, hero, title, h1 };
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const manifest = { base: BASE, date: DATE, pages: [], fullPage: [] };

  for (const locale of LOCALES) {
    for (const viewport of VIEWPORTS) {
      manifest.pages.push(await capture(page, locale, viewport));
    }
    const full = path.join(OUT, `full-${locale.id}-desktop.png`);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}${locale.path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.screenshot({ path: full, fullPage: true });
    manifest.fullPage.push({ locale: locale.id, file: full });
  }

  await browser.close();
  await writeFile(
    path.join(OUT, 'manifest.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8',
  );
  console.log(`Visual audit wrote ${OUT}`);
  for (const p of manifest.pages) {
    console.log(`- ${p.locale} ${p.viewport}: ${p.title}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
