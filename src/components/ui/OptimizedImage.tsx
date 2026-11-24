import Image, { type ImageProps } from 'next/image';
import {
  imageDeliveryDefaults,
  imagePresets,
  type ImagePresetName,
} from '@/config/imageDelivery';
import { cn } from '@/lib/cn';

type OptimizedImageProps = Omit<
  ImageProps,
  'quality' | 'sizes' | 'placeholder'
> & {
  readonly preset: ImagePresetName;
  readonly sizes?: string;
  readonly quality?: number;
};

/**
 * Thin wrapper around `next/image` with preset sizes, quality, and crop hints.
 * Runtime AVIF/WebP negotiation is configured in `next.config.ts`.
 */
export function OptimizedImage({
  preset,
  className,
  sizes,
  quality,
  alt,
  ...props
}: OptimizedImageProps) {
  const spec = imagePresets[preset];

  return (
    <Image
      alt={alt}
      sizes={sizes ?? spec.sizes}
      quality={quality ?? spec.quality ?? imageDeliveryDefaults.defaultQuality}
      className={cn(className)}
      style={{
        objectPosition: spec.objectPosition,
        ...props.style,
      }}
      {...props}
    />
  );
}