import { getContent } from './getContent';
import { locales, type Locale } from './locales';

/**
 * Parallel copies of the same content list in other locales, when they differ,
 * so layout can size to the longest language without mixing visible strings.
 */
export function siblingItemLists(
  locale: Locale,
  match: (content: ReturnType<typeof getContent>) => readonly string[] | undefined,
  current: readonly string[],
): readonly (readonly string[])[] {
  return locales
    .filter((other) => other !== locale)
    .map((other) => match(getContent(other)))
    .filter(
      (items): items is readonly string[] =>
        items !== undefined && items.join() !== current.join(),
    );
}