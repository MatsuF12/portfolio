import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-[100rem] px-5 md:px-10', className)}
      {...props}
    />
  );
}
