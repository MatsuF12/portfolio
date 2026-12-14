import { cn } from '@/lib/cn';

export function ChevronUpIcon({ className }: { readonly className?: string }) {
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
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}
