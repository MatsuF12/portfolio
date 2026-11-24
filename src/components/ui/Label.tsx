import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';
import { Fit } from './Fit';

export function Label({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      className={cn(
        'text-label text-ink-muted font-mono tracking-[0.08em] uppercase',
        className,
      )}
      {...props}
    >
      {typeof children === 'string' ? <Fit>{children}</Fit> : children}
    </p>
  );
}
