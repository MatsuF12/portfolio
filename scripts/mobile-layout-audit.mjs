import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const BASE = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000';
const OUT = path.join(
  process.cwd(),
  '.playwright-mcp/snapshots/mobile-layout-audit',
);
const LOCALES = ['/', '/pt-br', '/es'];
const WIDTHS = [360, 390, 414];

async function auditPage(page, locale, width) {
  const stops = [
    { id: 'hero', y: 0 },
    { id: 'about', selector: '#about' },
    { id: 'companies', selector: '#companies' },
    { id: 'contact', selector: '#contact' },
  ];
  const rows = [];

  for (const stop of stops) {
    if (stop.selector) {
      await page.locator(stop.selector).scrollIntoViewIfNeeded();
    } else {
      await page.evaluate((y) => window.scrollTo(0, y), stop.y);
    }
    await page.waitForTimeout(100);
    const file = path.join(
      OUT,
      'screenshots',
      `${locale.replace(/^\//, 'en')}-w${width}-${stop.id}.png`,
    );
    await page.screenshot({ path: file });
    const metrics = await page.evaluate((vw) => {
      const headline = document.querySelector(
        '[data-component="HeroHeadline"]',
      );
      const clips = headline
        ? [...headline.querySelectorAll('[class*="lineInner"]')].map((el) => ({
            clipped: el.scrollWidth > el.clientWidth + 1,
            sw: el.scrollWidth,
            cw: el.clientWidth,
          }))
        : [];
      return {
        scrollWidth: document.documentElement.scrollWidth,
        vw,
        headlineClips: clips,
      };
    }, width);
    rows.push({ locale, width, stop: stop.id, metrics });
  }
  return rows;
}

async function main() {
  await mkdir(path.join(OUT, 'screenshots'), { recursive: true });
  const browser = await chromium.launch();
  const all = [];

  for (const localePath of LOCALES) {
    for (const width of WIDTHS) {
      const context = await browser.newContext({
        viewport: { width, height: 800 },
      });
      const page = await context.newPage();
      await page.goto(`${BASE}${localePath}`, { waitUntil: 'networkidle' });
      all.push(...(await auditPage(page, localePath, width)));
      await context.close();
    }
  }

  await browser.close();
  const report = [
    '# Mobile layout audit',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    '| locale | width | stop | doc SW | headline clip |',
    '|--------|------:|------|-------:|:-------------|',
    ...all.map((r) => {
      const clip = r.metrics.headlineClips?.some((c) => c.clipped)
        ? 'yes'
        : 'no';
      return `| ${r.locale} | ${r.width} | ${r.stop} | ${r.metrics.scrollWidth} | ${clip} |`;
    }),
  ];
  await writeFile(path.join(OUT, 'report.md'), report.join('\n'), 'utf8');
  console.log(`Wrote ${path.join(OUT, 'report.md')}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
