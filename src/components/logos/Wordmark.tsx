import { cn } from '@/lib/cn';
import type { LogoProps } from './logo.types';

interface WordmarkProps extends LogoProps {
  readonly name: string;
}

/**
 * Typographic stand-in for companies without an official vector logo
 * available. It sets the real company name and never imitates a brand mark.
 */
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
