# 0003: Self-hosted Latin fonts

Status: Accepted

## Context

Both typefaces, Zen Kaku Gothic New and M PLUS 1 Code, are Japanese families. Loaded through `next/font/google`, they emitted hundreds of CJK `unicode-range` slices. A local Lighthouse run showed 241 font requests (about 2.8 MB) and about 480 KB of CSS.

## Decision

Self-host only the Latin subsets with `next/font/local`, in `src/styles/fonts`, with the SIL OFL license texts next to the files.

The page now loads 5 font files and about 24 KB of CSS. Total transfer is about 245 KiB.

## Consequences

- Far fewer requests and much less CSS, and no runtime dependency on Google Fonts.
- No CJK glyphs are available. Japanese text would fall back to a system font.
- If I add non-Latin copy, I have to re-subset the fonts first.
- I own the font files, so updates to the upstream families are manual.
