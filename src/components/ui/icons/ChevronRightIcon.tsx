import { cn } from '@/lib/cn';

export function ChevronRightIcon({
  className,
}: {
  readonly className?: string;
}) {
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
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
