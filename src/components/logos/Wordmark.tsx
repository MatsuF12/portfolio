import { cn } from '@/lib/cn';
import type { LogoProps } from './logo.types';

interface WordmarkProps extends LogoProps {
  readonly name: string;
}

export function Wordmark({ name, className }: WordmarkProps) {
  return (
    <span
      className={cn(
        'font-display flex items-center text-[1.6em] leading-none font-bold tracking-tight whitespace-nowrap',
        className,
      )}
    >
      {name}
    </span>
  );
}
