# Image optimization benchmark

Generated: 2026-11-24T13:19:41.832Z

## Portrait source (800×1000 cover, `top`)

| Rank | Tool | Format | Quality | Size |
| ---: | ---- | ------ | ------- | ---- |
| 1 | sharp | avif | 40 | 31.8 KiB |
| 2 | sharp | avif | 45 | 44.9 KiB |
| 3 | sharp | webp | 50 | 55.0 KiB |
| 4 | sharp | webp | 60 | 64.4 KiB |
| 5 | sharp | avif | 55 | 69.4 KiB |
| 6 | sharp | webp | 66 | 70.7 KiB |
| 7 | sharp | webp | 70 | 75.0 KiB |
| 8 | sharp | webp | 80 | 101.1 KiB |
| 9 | source | jpeg | — | 186.5 KiB |

**Smallest file in this run:** sharp avif q=40 (31.8 KiB).

**Production choice:** keep **WebP master** in `public/` (sharp q=66) for editing; **Next.js Image** serves **AVIF/WebP** on the wire at request width (best of both: small repo + smaller CDN responses).

### Runtime check (Next `/_next/image`, w=640, q=66)

| Negotiation | Approx. size |
| ----------- | ------------: |
| default (JPEG/WebP per Accept) | ~45 KiB |
| `Accept: image/avif` | **~21 KiB** (640px wide) |

`cwebp` / `avifenc` CLIs were not installed in the benchmark environment; **sharp** covered WebP and AVIF encoding.

## Processed assets

| Asset | Before | After (WebP master) |
| ----- | ------: | ------------------: |
| fabio-portrait | 186.5 KiB | 70.7 KiB |
| stefanini | 14.7 KiB | 14.7 KiB |
| alume | 21.3 KiB | 21.3 KiB |
| serasa-experian | 21.2 KiB | 21.2 KiB |
