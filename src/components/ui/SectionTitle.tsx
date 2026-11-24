import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

export function SectionTitle({
  className,
  ...props
}: ComponentPropsWithoutRef<'h2'>) {
  return (
    <h2
      className={cn(
        'reveal-on-scroll font-display text-title leading-[0.98] font-black tracking-[-0.04em] text-balance',
        className,
      )}
      {...props}
    />
  );
}
