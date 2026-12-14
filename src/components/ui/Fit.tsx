import { getRequestLocale } from '@/i18n/requestLocale';
import { otherLocaleVariants } from '@/i18n/localeVariants';
import { cn } from '@/lib/cn';

interface FitProps {
  readonly children: string;

  readonly variants?: readonly string[];

  readonly inline?: boolean;

  readonly suffix?: React.ReactNode;

  readonly wrapClassName?: string;
}

const fitWrapClassName = 'inline-flex max-w-full items-center gap-[0.35em]';

export function Fit({
  children,
  variants,
  inline = false,
  suffix,
  wrapClassName,
}: FitProps) {
  const others = (
    variants ?? otherLocaleVariants(getRequestLocale(), children)
  ).filter((variant, index, all) => {
    return variant !== children && all.indexOf(variant) === index;
  });
  if (others.length === 0) {
    if (!suffix) {
      return children;
    }
    return (
      <span className={cn(fitWrapClassName, wrapClassName)}>
        {children}
        {suffix}
      </span>
    );
  }

  return (
    <span
      className={cn('locale-fit', inline && 'locale-fit-inline')}
      data-fit-a={others[0]}
      data-fit-b={others[1]}
    >
      <span
        className={suffix ? cn(fitWrapClassName, wrapClassName) : undefined}
      >
        {children}
        {suffix}
      </span>
    </span>
  );
}
