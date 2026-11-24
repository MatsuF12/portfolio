# 0004: One static route per language

Status: Accepted

## Context

The page is offered in English, Brazilian Portuguese and Spanish. It is a single static page, so the language has to be chosen without a server deciding per request and without shipping all three copies to the browser.

## Decision

Each language is its own prerendered route.

- English is the default and lives at `/`. Portuguese is at `/pt-br` and Spanish at `/es`.
- The two route trees (`app/(default)` and `app/[locale]`) each have a root layout, so `<html lang>` is right in the HTML. Both render the same `HomePage` with a different locale.
- Copy lives in `src/content/<locale>/`, one small module per section, checked against the `Content` type. Facts that do not change with the language (links, company names, measured scores) stay in `src/content/`.
- The route sets the locale once with `setRequestLocale`. Server Components read their copy with `getContent()`. Client Components receive the few strings they need as props.
- The header links to the three routes with `?set-locale=` so an explicit choice is stored in the `portfolio-locale` cookie.
- On the first visit to `/`, middleware reads `Accept-Language` (or `x-portfolio-simulate-accept-language` / dev `simulate-accept-language` for tests) and redirects when needed. Unsupported or invalid values fall back to English (`/`).

## Consequences

- A visitor downloads one language. Switching is a normal page load.
- Search engines get one URL per language, tied together with `hreflang` alternates and the sitemap.
- The locale holder relies on React's `cache`, which is scoped to one server render. A component that reads copy outside a route that called `setRequestLocale` gets English.
- Adding a language means a new folder in `src/content`, an entry in `src/i18n/locales.ts` and one line in `src/i18n/getContent.ts`.
- Job titles are kept in English in every language, as they appear on my profile.
