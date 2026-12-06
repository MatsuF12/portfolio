import { cn } from '@/lib/cn';

export function PlayIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('size-[1em]', className)}
    >
      <path d="M8 6.5v11l9-5.5-9-5.5Z" />
    </svg>
  );
}
