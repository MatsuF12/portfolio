/**
 * Link check for the continuous-improvement agent.
 *
 * Checks every URL in the sitemap, every internal link found on those
 * pages, and the main external links (LinkedIn, GitHub). Internal
 * failures exit non-zero; external failures only warn — one failed
 * external check is a warning, two cycles in a row is a fix.
 *
 * Usage:
 *   AUDIT_BASE_URL=https://matsuf.dev pnpm audit:links
 */
const BASE = (process.env.AUDIT_BASE_URL ?? 'https://matsuf.dev').replace(
  /\/$/,
  '',
);

const EXTERNAL_LINKS = [
  'https://www.linkedin.com/in/fabio-matsumoto/',
  'https://github.com/MatsuF12',
  'https://github.com/MatsuF12/skill-explanation-in-video',
];

const TIMEOUT_MS = 10_000;

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'user-agent': 'matsuf.dev-link-check/1.0' },
    });
    return {
      url,
      status: res.status,
      ok: res.ok,
      body: res.ok ? await res.text() : '',
    };
  } catch (error) {
    return { url, status: 0, ok: false, error: String(error) };
  } finally {
    clearTimeout(timer);
  }
}

function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function internalLinks(html, pageUrl) {
  const links = new Set();
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (href.startsWith('/')) links.add(new URL(href, pageUrl).toString());
  }
  return [...links];
}

async function main() {
  const failures = [];
  const warnings = [];

  const sitemap = await check(`${BASE}/sitemap.xml`);
  if (!sitemap.ok) {
    console.error(`FAIL sitemap ${BASE}/sitemap.xml (${sitemap.status})`);
    process.exit(1);
  }
  const pages = sitemapUrls(sitemap.body);
  console.log(`Sitemap: ${pages.length} URLs`);

  const seen = new Set();
  for (const pageUrl of pages) {
    const page = await check(pageUrl);
    console.log(`${page.ok ? 'ok  ' : 'FAIL'} ${page.status} ${pageUrl}`);
    if (!page.ok) {
      failures.push(pageUrl);
      continue;
    }
    for (const link of internalLinks(page.body, pageUrl)) {
      if (seen.has(link)) continue;
      seen.add(link);
      const res = await check(link);
      console.log(
        `${res.ok ? 'ok  ' : 'FAIL'} ${res.status} ${link} (from ${pageUrl})`,
      );
      if (!res.ok) failures.push(link);
    }
  }

  for (const url of EXTERNAL_LINKS) {
    const res = await check(url);
    console.log(`${res.ok ? 'ok  ' : 'WARN'} ${res.status} ${url} (external)`);
    if (!res.ok) warnings.push(url);
  }

  if (warnings.length > 0) {
    console.log(`Warnings (external, non-blocking): ${warnings.join(', ')}`);
  }
  if (failures.length > 0) {
    console.error(`FAIL ${failures.length} internal link(s) broken`);
    process.exit(1);
  }
  console.log('Link check passed.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
