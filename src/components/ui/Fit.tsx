import { getRequestLocale } from '@/i18n/requestLocale';
import { otherLocaleVariants } from '@/i18n/localeVariants';
import { cn } from '@/lib/cn';

interface FitProps {
  readonly children: string;
  
  readonly variants?: readonly string[];
  
  readonly inline?: boolean;
}

export function Fit({ children, variants, inline = false }: FitProps) {
  const others = (
    variants ?? otherLocaleVariants(getRequestLocale(), children)
  ).filter((variant, index, all) => {
    return variant !== children && all.indexOf(variant) === index;
  });
  if (others.length === 0) return children;

  return (
    <span
      className={cn('locale-fit', inline && 'locale-fit-inline')}
      data-fit-a={others[0]}
      data-fit-b={others[1]}
    >
      <span>{children}</span>
    </span>
  );
}
