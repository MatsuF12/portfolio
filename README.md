# Portfolio

This is my personal portfolio. I am a frontend-heavy full stack engineer, and the site is a single static page with my work, experience and contact details.

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript in strict mode
- Tailwind CSS v4, plus CSS Modules for keyframes and masks
- pnpm 10 and Node 22
- ESLint and Prettier

## Running locally

```bash
pnpm install
pnpm dev          # development server
pnpm build        # production build
pnpm lint         # ESLint
pnpm typecheck    # tsc --noEmit
pnpm format       # Prettier, write
pnpm measure      # rewrite the Lighthouse scores in src/content
```

`pnpm measure` expects `pnpm start` running on port 3200.

`pnpm format:check` runs Prettier without writing, and CI uses it.

## Project structure

```text
src/
  app/                 one route tree per language, robots and sitemap
  components/
    atmosphere/        seigaiha SVG background and page grain
    layout/            html shell, header, footer, navigation, language switch
    logos/             company logos as SVG paths
    motion/            marquee (logo belt)
    pages/             the page itself, shared by every language
    sections/          one folder per page section
    ui/                small shared primitives (Container, Section, Label)
  content/             facts that are the same in every language
    en/ pt-br/ es/     copy for each language, one module per section
  hooks/               pointer, layout measurement and web vitals hooks
  i18n/                locale list, current locale and copy lookup
  lib/                 small helpers (cn, SEO, vitals formatting)
  styles/              Tailwind entry, tokens, base and motion CSS, fonts
  types/               types for the content modules
```

## Conventions

- One component per file, with named exports only.
- No barrel files. I import from the file that defines the thing.
- Portfolio copy and interface labels live in `src/content/<locale>`. Components hold no text of their own.
- Components are Server Components by default. Client Components carry the `.client.tsx` suffix.
- CSS Modules are only for keyframes and masks. Everything else is Tailwind.
- Types for the content modules live in `src/types`.

## Editing content

Text, experience and projects are in `src/content/<locale>/*.ts`, once per language. Links and company data are in `src/content/*.ts`. Items I still have to confirm are marked `TODO(fabio)`. Search for that string to find them.

## Languages

English is served at `/`, Brazilian Portuguese at `/pt-br` and Spanish at `/es`. Each one is a prerendered page, and the header links between them.

## Decisions

- [0001: CSS-first motion](docs/adr/0001-css-first-motion.md)
- [0002: No WebGL](docs/adr/0002-no-webgl.md)
- [0003: Self-hosted Latin fonts](docs/adr/0003-self-hosted-latin-fonts.md)
- [0004: One static route per language](docs/adr/0004-locale-routes.md)

## Fonts

The site uses Zen Kaku Gothic New and M PLUS 1 Code, both under the SIL Open Font License. Only the Latin subsets are self-hosted in `src/styles/fonts`, and the license texts sit next to the font files.
