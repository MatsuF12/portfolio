import { SeigaihaPattern } from '@/components/atmosphere/seigaiha/SeigaihaPattern';
import { getContent } from '@/i18n/getContent';
import { cn } from '@/lib/cn';

export function PortraitPlaceholder({ className }: { className?: string }) {
  const { ui } = getContent();

  return (
    <div
      className={cn(
        'bg-surface border-line relative aspect-[4/5] overflow-hidden rounded-3xl border',
        className,
      )}
    >
      <SeigaihaPattern className="absolute inset-0" />
      <p className="text-label text-ink-muted absolute bottom-4 left-4 font-mono tracking-[0.08em] uppercase">
        {ui.about.portrait}
      </p>
    </div>
  );
}
