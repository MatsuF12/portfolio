import { cn } from '@/lib/cn';

export function ArrowDownIcon({ className }: { readonly className?: string }) {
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
      <path d="M12 5v12" />
      <path d="m7 14 5 5 5-5" />
    </svg>
  );
}
