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
          <PlainOnNarrowTitle text={children} />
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

function PlainOnNarrowTitle({ text }: { readonly text: string }) {
  const lines = text.split('\n');

  if (lines.length === 1) {
    return (
      <>
        <span className="md:hidden">{text}</span>
        <span className="hidden md:inline">
          <Fit>{text}</Fit>
        </span>
      </>
    );
  }

  return (
    <>
      <span className="md:hidden">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
      <span className="hidden md:inline">
        {lines.map((line) => (
          <span key={line} className="block">
            <Fit>{line}</Fit>
          </span>
        ))}
      </span>
    </>
  );
}
