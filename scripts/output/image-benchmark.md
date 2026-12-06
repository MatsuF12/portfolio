# Image optimization benchmark

Generated: 2026-11-25T15:03:13.462Z

## Portrait source (800×1000 cover, `top`)

| Rank | Tool   | Format | Quality | Size      |
| ---: | ------ | ------ | ------- | --------- |
|    1 | sharp  | avif   | 40      | 31.8 KiB  |
|    2 | sharp  | avif   | 45      | 44.9 KiB  |
|    3 | sharp  | webp   | 50      | 55.0 KiB  |
|    4 | sharp  | webp   | 60      | 64.4 KiB  |
|    5 | sharp  | avif   | 55      | 69.4 KiB  |
|    6 | sharp  | webp   | 66      | 70.7 KiB  |
|    7 | sharp  | webp   | 70      | 75.0 KiB  |
|    8 | sharp  | webp   | 80      | 101.1 KiB |
|    9 | source | jpeg   | —       | 186.5 KiB |

**Smallest file in this run:** sharp avif q=40 (31.8 KiB).

**Production choice:** keep **WebP master** in `public/` (sharp q=66) for editing; **Next.js Image** serves **AVIF/WebP** on the wire at request width (best of both: small repo + smaller CDN responses).

## Processed assets

| Asset           |    Before | After (WebP master) |
| --------------- | --------: | ------------------: |
| fabio-portrait  | 186.5 KiB |            70.7 KiB |
| stefanini       |  14.2 KiB |            14.2 KiB |
| alume           |  19.8 KiB |            19.8 KiB |
| serasa-experian |  20.3 KiB |            20.3 KiB |
| workana         | 180.5 KiB |            35.4 KiB |
| james-tip       | 220.3 KiB |            43.4 KiB |
