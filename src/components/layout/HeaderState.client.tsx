'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import styles from './header.module.css';
import { useHeaderSolid } from './useHeaderSolid';

interface HeaderStateProps {
  readonly children: ReactNode;
}

/**
 * The header stays fixed. Over the hero it stays transparent with a vertical
 * backdrop blur; once the hero scrolls away, a solid canvas tint fades in.
 */
export function HeaderState({ children }: HeaderStateProps) {
  const isSolid = useHeaderSolid();

  return (
    <header
      data-component="SiteHeader"
      data-solid={isSolid || undefined}
      className={cn(
        'fixed inset-x-0 top-0 z-50 overflow-visible transition-[border-color] duration-300',
        isSolid && 'border-line border-b',
      )}
    >
      <div
        aria-hidden
        className={cn(styles.backdrop, isSolid && styles.backdropSolid)}
      />
      <div className="relative z-1">{children}</div>
    </header>
  );
}