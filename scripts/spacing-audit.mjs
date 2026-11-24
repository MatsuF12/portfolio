import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const BASE = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000';
const OUT = path.join(
  process.cwd(),
  '.playwright-mcp/snapshots/portfolio-spacing-audit',
);

const LOCALES = [
  { id: 'en', path: '/' },
  { id: 'pt-br', path: '/pt-br' },
  { id: 'es', path: '/es' },
];

const VIEWPORTS = [
  { id: 'desktop', width: 1440, height: 900 },
  { id: 'mobile', width: 390, height: 844 },
];

const SECTION_IDS = [
  'companies',
  'about',
  'performance',
  'experience',
  'work',
  'stack',
  'contact',
];

const SCROLL_TARGETS = [
  { id: 'scroll-top', y: 0 },
  { id: 'hero-headline', selector: '[data-component="HeroHeadline"]' },
  { id: 'hero-meta', selector: '#main > section:first-of-type .border-t' },
  { id: 'companies', selector: '#companies' },
  { id: 'about-title', selector: '#about-title' },
  { id: 'performance-title', selector: '#performance-title' },
  { id: 'experience-title', selector: '#experience-title' },
  { id: 'work-title', selector: '#work-title' },
  { id: 'stack-title', selector: '#stack-title' },
  { id: 'contact-title', selector: '#contact-title' },
  { id: 'footer', selector: 'footer' },
];

async function measureSectionGaps(page) {
  return page.evaluate((ids) => {
    const rect = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        top: r.top + window.scrollY,
        bottom: r.bottom + window.scrollY,
        height: r.height,
      };
    };
    const byId = (id) => rect(document.getElementById(id));
    const hero = document.querySelector('#main > section:first-of-type');
    const pairs = [];
    const heroR = rect(hero);
    const first = byId(ids[0]);
    if (heroR && first) {
      pairs.push({
        from: 'hero',
        to: ids[0],
        gapPx: Math.round(first.top - heroR.bottom),
      });
    }
    for (let i = 0; i < ids.length - 1; i += 1) {
      const a = byId(ids[i]);
      const b = byId(ids[i + 1]);
      if (!a || !b) continue;
      pairs.push({
        from: ids[i],
        to: ids[i + 1],
        gapPx: Math.round(b.top - a.bottom),
      });
    }
    const footer = document.querySelector('footer');
    const contact = byId('contact');
    const footerR = rect(footer);
    if (contact && footerR) {
      pairs.push({
        from: 'contact',
        to: 'footer',
        gapPx: Math.round(footerR.top - contact.bottom),
      });
    }
    return pairs;
  }, SECTION_IDS);
}

async function main() {
  await mkdir(path.join(OUT, 'screenshots'), { recursive: true });
  const browser = await chromium.launch();
  const rows = [];
  let shotCount = 0;

  for (const locale of LOCALES) {
    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
      });
      const page = await context.newPage();
      await page.goto(`${BASE}${locale.path}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => window.scrollTo(0, 0));

      const gaps = await measureSectionGaps(page);
      for (const g of gaps) {
        rows.push({
          locale: locale.id,
          viewport: viewport.id,
          ...g,
        });
      }

      for (const target of SCROLL_TARGETS) {
        if (target.selector) {
          const el = page.locator(target.selector).first();
          if ((await el.count()) > 0) {
            await el.scrollIntoViewIfNeeded();
          }
        } else {
          await page.evaluate((y) => window.scrollTo(0, y), target.y);
        }
        await page.waitForTimeout(120);
        const file = path.join(
          OUT,
          'screenshots',
          `${locale.id}-${viewport.id}-${target.id}.png`,
        );
        await page.screenshot({ path: file, fullPage: false });
        shotCount += 1;
      }

      const articles = page.locator('#work article');
      const n = await articles.count();
      for (let i = 0; i < n; i += 1) {
        await articles.nth(i).scrollIntoViewIfNeeded();
        await page.waitForTimeout(120);
        const file = path.join(
          OUT,
          'screenshots',
          `${locale.id}-${viewport.id}-work-sheet-${i + 1}.png`,
        );
        await page.screenshot({ path: file, fullPage: false });
        shotCount += 1;
      }

      const ctaCount = await page.locator('body aside').count();
      for (let i = 0; i < ctaCount; i += 1) {
        const aside = page.locator('body aside').nth(i);
        await aside.scrollIntoViewIfNeeded();
        await page.waitForTimeout(120);
        const file = path.join(
          OUT,
          'screenshots',
          `${locale.id}-${viewport.id}-cta-${i + 1}.png`,
        );
        await page.screenshot({ path: file, fullPage: false });
        shotCount += 1;
      }

      await page.evaluate(() =>
        window.scrollTo(0, document.documentElement.scrollHeight),
      );
      await page.waitForTimeout(120);
      await page.screenshot({
        path: path.join(
          OUT,
          'screenshots',
          `${locale.id}-${viewport.id}-scroll-bottom.png`,
        ),
        fullPage: false,
      });
      shotCount += 1;

      await context.close();
    }
  }

  await browser.close();

  const report = [
    '# Portfolio spacing audit',
    '',
    `Generated: ${new Date().toISOString()}`,
    `Screenshots: ${shotCount}`,
    '',
    '## Section gaps (scrollY; negative = overlap)',
    '',
    '| locale | viewport | from | to | gapPx |',
    '|--------|----------|------|-----|-------|',
    ...rows.map(
      (r) =>
        `| ${r.locale} | ${r.viewport} | ${r.from} | ${r.to} | ${r.gapPx} |`,
    ),
    '',
    '## Flagged (|gapPx| > 8 across locales at same viewport for same pair)',
    '',
  ];

  const byPair = new Map();
  for (const r of rows) {
    const key = `${r.viewport}:${r.from}->${r.to}`;
    if (!byPair.has(key)) byPair.set(key, []);
    byPair.get(key).push(r);
  }
  for (const [key, group] of byPair) {
    const gaps = group.map((g) => g.gapPx);
    const spread = Math.max(...gaps) - Math.min(...gaps);
    if (spread > 8) {
      report.push(
        `- **${key}**: spread ${spread}px — ${JSON.stringify(group)}`,
      );
    }
  }

  await writeFile(path.join(OUT, 'report.md'), report.join('\n'), 'utf8');
  console.log(
    `Wrote ${shotCount} screenshots and ${path.join(OUT, 'report.md')}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
