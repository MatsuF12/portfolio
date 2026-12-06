'use client';

import { CopyStatusIcon } from '@/components/ui/CopyStatusIcon.client';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { cn } from '@/lib/cn';

interface CopyEmailButtonProps {
  readonly address: string;
  readonly copyLabel: string;
  readonly copiedLabel: string;
  readonly className?: string;
  readonly children: React.ReactNode;
}

export function CopyEmailButton({
  address,
  copyLabel,
  copiedLabel,
  className,
  children,
}: CopyEmailButtonProps) {
  const { copied, copy } = useCopyToClipboard(address);

  return (
    <button
      type="button"
      onClick={() => void copy()}
      className={cn(
        'cursor-pointer text-left transition-colors duration-300',
        copied ? 'text-accent' : 'text-inherit',
        className,
      )}
    >
      {children}
      <CopyStatusIcon copied={copied} />
      <span className="sr-only">{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
}
