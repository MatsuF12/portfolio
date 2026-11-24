import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

export function Label({ className, ...props }: ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      className={cn(
        'text-label text-ink-muted font-mono tracking-[0.08em] uppercase',
        className,
      )}
      {...props}
    />
  );
}
