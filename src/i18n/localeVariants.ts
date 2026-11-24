import { getContent } from './getContent';
import { locales, type Locale } from './locales';

type Variants = Readonly<Record<Locale, string>>;

let index: Map<string, Variants> | undefined;

const keyOf = (locale: Locale, text: string) => `${locale}\u0000${text}`;

/**
 * Walks every locale's content side by side. Strings at the same path are
 * translations of each other, so each one is indexed with its siblings.
 */
function collect(
  nodes: Readonly<Record<Locale, unknown>>,
  add: (variants: Variants) => void,
): void {
  const values = locales.map((locale) => nodes[locale]);
  const [first] = values;

  if (typeof first === 'string') {
    if (values.every((value) => typeof value === 'string')) {
      add(nodes as Variants);
    }
    return;
  }

  if (first === null || typeof first !== 'object') return;

  for (const key of Object.keys(first)) {
    const children = Object.fromEntries(
      locales.map((locale) => [
        locale,
        (nodes[locale] as Record<string, unknown> | undefined)?.[key],
      ]),
    ) as Record<Locale, unknown>;
    collect(children, add);
  }
}

function buildIndex(): Map<string, Variants> {
  const built = new Map<string, Variants>();
  const content = Object.fromEntries(
    locales.map((locale) => [locale, getContent(locale)]),
  ) as Record<Locale, unknown>;

  collect(content, (variants) => {
    for (const locale of locales) {
      const key = keyOf(locale, variants[locale]);
      if (!built.has(key)) built.set(key, variants);
    }
  });
  return built;
}

/**
 * The same string in each of the other locales, always in locale order, so
 * pieces of a composed sentence can be translated and joined position by
 * position. Text that is not in the content stands for itself.
 */
export function otherLocaleVariants(locale: Locale, text: string): string[] {
  index ??= buildIndex();
  const variants = index.get(keyOf(locale, text));

  return locales
    .filter((other) => other !== locale)
    .map((other) => variants?.[other] ?? text);
}
