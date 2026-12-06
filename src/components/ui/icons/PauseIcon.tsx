import { cn } from '@/lib/cn';

export function PauseIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={cn('size-[1em]', className)}
    >
      <path d="M9.5 7.5v9M14.5 7.5v9" />
    </svg>
  );
}
