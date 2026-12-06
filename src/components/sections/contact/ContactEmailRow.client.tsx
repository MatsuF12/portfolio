'use client';

import { CopyStatusIcon } from '@/components/ui/CopyStatusIcon.client';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { cn } from '@/lib/cn';

interface ContactEmailRowProps {
  readonly address: string;
  readonly copyLabel: string;
  readonly copiedLabel: string;
  readonly fieldLabel: React.ReactNode;
  readonly display: string;
}

export function ContactEmailRow({
  address,
  copyLabel,
  copiedLabel,
  fieldLabel,
  display,
}: ContactEmailRowProps) {
  const { copied, copy } = useCopyToClipboard(address);

  return (
    <button
      type="button"
      onClick={() => void copy()}
      className={cn(
        'group hover:text-accent grid w-full cursor-pointer items-baseline gap-1 py-5 text-left transition-colors duration-300 md:grid-cols-[6rem_1fr] md:gap-4',
        copied ? 'text-accent' : 'text-inherit',
      )}
    >
      <span className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
        {fieldLabel}
      </span>
      <span className="font-display inline-flex w-fit max-w-full items-center gap-[0.35em] text-xl font-bold tracking-tight underline-offset-8 group-hover:underline xl:text-3xl">
        {display}
        <CopyStatusIcon copied={copied} />
      </span>
      <span className="sr-only">{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
}
