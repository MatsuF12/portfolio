'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useHeaderSolid } from './useHeaderSolid';

interface HeaderStateProps {
  readonly children: ReactNode;
}

/**
 * The header stays fixed. It is transparent while the hero is on screen and
 * picks up a solid background once the hero scrolls away.
 */
export function HeaderState({ children }: HeaderStateProps) {
  const isSolid = useHeaderSolid();

  return (
    <header
      data-component="SiteHeader"
      data-solid={isSolid || undefined}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        isSolid && 'bg-canvas border-line border-b',
      )}
    >
      {children}
    </header>
  );
}
