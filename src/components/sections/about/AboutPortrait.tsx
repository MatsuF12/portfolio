import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { imagePresets } from '@/config/imageDelivery';
import { profile } from '@/content/profile';
import { cn } from '@/lib/cn';

export function AboutPortrait({ className }: { readonly className?: string }) {
  const { path, priority } = imagePresets.portrait;

  return (
    <figure
      className={cn(
        'border-line bg-surface relative aspect-[4/5] overflow-hidden rounded-3xl border',
        className,
      )}
    >
      <OptimizedImage
        preset="portrait"
        src={path}
        alt={`Portrait of ${profile.fullName}, ${profile.role}`}
        fill
        priority={priority}
        className="object-cover"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(11_18_32/0.45)] via-transparent to-transparent"
      />
    </figure>
  );
}
