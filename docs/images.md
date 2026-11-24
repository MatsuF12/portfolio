# Raster images

## Add a new photo

1. Put the **source** under `public/images/sources/<area>/` (JPEG or PNG). Experience rows use `public/images/sources/experience/`. AI heroes use the `letterbox` job (12% pad, `--surface` background) so they match screenshot crops.
2. Add a **preset** in [`src/config/imageDelivery.ts`](../src/config/imageDelivery.ts) (`path`, `sizes`, `quality`, crop).
3. Add a **job** in [`scripts/optimize-images.mjs`](../scripts/optimize-images.mjs).
4. Run `pnpm images:optimize` to write WebP masters under `public/`.
5. Render with [`OptimizedImage`](../src/components/ui/OptimizedImage.tsx) and the preset name.

## Delivery stack

| Layer                              | Role                                        |
| ---------------------------------- | ------------------------------------------- |
| **sharp** (`pnpm images:optimize`) | Crop, resize, WebP master in repo           |
| **next/image**                     | Per-viewport resize, AVIF/WebP, cache       |
| **OptimizedImage**                 | Shared `quality`, `sizes`, `objectPosition` |

Benchmark output: [`scripts/output/image-benchmark.md`](../scripts/output/image-benchmark.md).
