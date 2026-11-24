import { getRequestLocale } from '@/i18n/requestLocale';
import { otherLocaleVariants } from '@/i18n/localeVariants';
import { cn } from '@/lib/cn';

interface FitProps {
  readonly children: string;
  /**
   * The text in the other locales. Defaults to a lookup in the content;
   * pass it for copy composed from several strings.
   */
  readonly variants?: readonly string[];
  /** Keep the copy on the line with the inline content around it. */
  readonly inline?: boolean;
}

/**
 * Sizes a piece of copy to its longest translation, so switching languages
 * swaps the words without moving the layout. The other translations sit in
 * the same grid cell as invisible pseudo-elements: they take up space but
 * are not in the DOM text, the accessibility tree, or find-in-page.
 */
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
