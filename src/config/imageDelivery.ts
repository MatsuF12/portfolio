/**
 * Shared delivery defaults for `next/image` and the `optimize-images` script.
 * Add a preset here when a new raster asset joins the site.
 */
export const imageDeliveryDefaults = {
  /** Next serves AVIF first, then WebP; master files in `public/` stay WebP. */
  runtimeFormats: ['image/avif', 'image/webp'] as const,
  defaultQuality: 68,
} as const;

export const imagePresets = {
  portrait: {
    path: '/about/fabio-matsumoto.webp',
    source: 'public/images/sources/about/fabio-matsumoto.jpg',
    width: 800,
    height: 1000,
    maxWidth: 800,
    aspect: 4 / 5,
    cropPosition: 'top' as const,
    quality: 66,
    sizes: '(min-width: 48rem) 28vw, min(96vw, 24rem)',
    objectPosition: '50% 18%',
    priority: true,
  },
  experience: {
    maxWidth: 1200,
    aspect: 8 / 5,
    cropPosition: 'top' as const,
    quality: 70,
    sizes: '(min-width: 48rem) 30vw, 100vw',
    objectPosition: 'top',
  },
} as const satisfies Record<string, ImagePresetBase>;

export type ImagePresetName = keyof typeof imagePresets;

interface ImagePresetBase {
  readonly maxWidth: number;
  readonly aspect: number;
  readonly cropPosition: 'top' | 'centre' | 'attention';
  readonly quality: number;
  readonly sizes: string;
  readonly objectPosition?: string;
  readonly width?: number;
  readonly height?: number;
  readonly path?: string;
  readonly source?: string;
  readonly priority?: boolean;
}
