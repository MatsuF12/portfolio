import { otherLocaleVariants } from '@/i18n/localeVariants';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';

const EXPERIENCE_YEAR = /^(202[1-5])$/;

export function ExperiencePeriod({ period }: { readonly period: string }) {
  const locale = getRequestLocale();
  const variants = otherLocaleVariants(locale, period).filter(
    (variant, index, all) =>
      variant !== period && all.indexOf(variant) === index,
  );

  const body = renderPeriod(period);

  if (variants.length === 0) return body;

  return (
    <span
      className={cn('locale-fit')}
      data-fit-a={variants[0]}
      data-fit-b={variants[1]}
    >
      <span>{body}</span>
    </span>
  );
}

function renderPeriod(period: string) {
  return period.split(/(\d{4})/g).map((part, index) => {
    if (!part) return null;
    if (EXPERIENCE_YEAR.test(part)) {
      return (
        <span key={`${index}-${part}`} className="text-accent">
          {part}
        </span>
      );
    }
    return <span key={`${index}-${part}`}>{part}</span>;
  });
}