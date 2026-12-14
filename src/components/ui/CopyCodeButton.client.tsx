'use client';

import { CopyStatusIcon } from '@/components/ui/CopyStatusIcon.client';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { cn } from '@/lib/cn';

interface CopyCodeButtonProps {
  readonly text: string;
  readonly copyLabel: string;
  readonly copiedLabel: string;
}

export function CopyCodeButton({
  text,
  copyLabel,
  copiedLabel,
}: CopyCodeButtonProps) {
  const { copied, copy } = useCopyToClipboard(text);

  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={copied ? copiedLabel : copyLabel}
      className={cn(
        'text-label absolute top-3 right-3 cursor-pointer rounded-md border px-2.5 py-1.5 font-mono tracking-[0.08em] uppercase transition-colors duration-300',
        copied
          ? 'border-line bg-canvas/60 text-accent'
          : 'border-line bg-canvas/60 text-ink-muted hover:text-ink',
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        <CopyStatusIcon copied={copied} />
        {copied ? copiedLabel : copyLabel}
      </span>
    </button>
  );
}
