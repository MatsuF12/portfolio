# Portfolio

Personal site for [matsuf.dev](https://matsuf.dev). I am a frontend-heavy full stack engineer. The app is a single static page per locale with about, performance, experience, selected work, stack and contact.

## Stack

- Next.js 16 (App Router, Cache Components) and React 19
- TypeScript in strict mode
- Tailwind CSS v4, plus CSS Modules for keyframes and masks
- pnpm 10 and Node 22
- ESLint, Prettier, Vitest and Playwright

## Running locally

```bash
pnpm install
pnpm dev              # development server (http://localhost:3000)
pnpm build            # production build
pnpm start            # serve the production build
pnpm lint             # ESLint
pnpm typecheck        # tsc --noEmit
pnpm format           # Prettier, write
pnpm format:check     # Prettier, check only (same as CI)
pnpm test             # Vitest unit tests
pnpm test:e2e         # Playwright (needs a running server)
pnpm audit:deps       # pnpm audit for production dependencies only
```

### Scripts

| Command                    | Purpose                                                                                                                      |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `pnpm measure`             | Lighthouse desktop run; rewrites `src/content/lighthouse.ts`. Start the app on port **3200** first (`PORT=3200 pnpm start`). |
| `pnpm images:optimize`     | Compress images under `public/images/sources/` into WebP under `public/`.                                                    |
| `pnpm images:og`           | Regenerate `public/og/social.jpg` (1200×630, face in the left square for WhatsApp).                                          |
| `pnpm audit:mobile-layout` | Playwright spacing audit; writes snapshots under `.playwright-mcp/`.                                                         |

`pnpm test:e2e` uses `PLAYWRIGHT_BASE_URL` when set; otherwise it expects `http://localhost:3000`.

## CI

GitHub Actions on every push and pull request: `lint`, `typecheck`, `format:check`, `build`, `audit:deps`. Pushes to `main` deploy to Vercel after checks pass.

## Project structure

```text
src/
  app/                 routes per locale, robots, sitemap, OG image under public/og/
  components/
    atmosphere/        seigaiha SVG background and page grain
    layout/            html shell, header, footer, local time, navigation
    logos/             company logos as SVG paths
    motion/            marquee (logo belt)
    pages/             HomePage shared by every locale
    sections/          one folder per page section
    ui/                shared primitives (Container, Section, Label)
  config/              image presets, security headers for next.config
  content/             profile, companies, lighthouse; copy per locale in en/, pt-br/, es/
  hooks/               pointer, layout measurement and web vitals
  i18n/                locale list, current locale and copy lookup
  lib/                 helpers (cn, SEO, vitals formatting, ratings)
  styles/              Tailwind entry, tokens, base and motion CSS, fonts
  types/               types for the content modules
scripts/               lighthouse measure, image optimize, layout audits
```

## Conventions

- One component per file, with named exports only.
- No barrel files. Import from the file that defines the symbol.
- Copy and UI strings live in `src/content/<locale>`. Components do not hardcode user-facing text.
- Server Components by default. Client components use the `.client.tsx` suffix.
- CSS Modules are for keyframes and masks. Layout and typography use Tailwind.
- Types for content modules live in `src/types`.

## Editing content

Text, experience and projects are in `src/content/<locale>/*.ts`. Shared facts (profile, companies, lighthouse) are in `src/content/*.ts`. Page meta, Open Graph text and `public/og/social.jpg` support SEO.

## Languages

English at `/`, Brazilian Portuguese at `/pt-br`, Spanish at `/es`. Each route is prerendered; the header switches locale with hreflang metadata.

## Security and SEO

Response security headers are defined in `src/config/securityHeaders.ts` and applied in `next.config.ts` (relaxed CSP in development for Turbopack). Metadata includes canonical URLs, hreflang, Twitter cards, Person JSON-LD and a shared OG image.

## Decisions

- [0001: CSS-first motion](docs/adr/0001-css-first-motion.md)
- [0002: No WebGL](docs/adr/0002-no-webgl.md)
- [0003: Self-hosted Latin fonts](docs/adr/0003-self-hosted-latin-fonts.md)
- [0004: One static route per language](docs/adr/0004-locale-routes.md)

## Fonts

Zen Kaku Gothic New and M PLUS 1 Code, both SIL Open Font License. Latin subsets are self-hosted in `src/styles/fonts`; license files sit next to the font files.
