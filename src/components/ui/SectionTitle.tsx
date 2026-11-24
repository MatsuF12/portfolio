import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';
import { Fit } from './Fit';

export function SectionTitle({
  className,
  children,
  plainOnNarrow = false,
  ...props
}: SectionTitleProps) {
  return (
    <h2
      className={cn(
        'reveal-on-scroll font-display text-title leading-[0.98] font-black tracking-[-0.04em] text-balance',
        plainOnNarrow && 'max-md:max-w-full min-w-0 max-md:text-pretty',
        className,
      )}
      {...props}
    >
      {typeof children === 'string' ? (
        plainOnNarrow ? (
          <>
            <span className="md:hidden">{children}</span>
            <span className="hidden md:inline">
              <Fit>{children}</Fit>
            </span>
          </>
        ) : (
          <Fit>{children}</Fit>
        )
      ) : (
        children
      )}
    </h2>
  );
}

interface SectionTitleProps extends ComponentPropsWithoutRef<'h2'> {
  /** Skip locale-fit sizing on narrow viewports so the line can stay on one row. */
  readonly plainOnNarrow?: boolean;
}
