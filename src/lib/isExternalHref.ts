export function isExternalHref(href: string): boolean {
  return href.startsWith('https://') || href.startsWith('http://');
}

export function opensInNewTabHref(href: string): boolean {
  return isExternalHref(href) || /\.pdf(?:$|[?#])/i.test(href);
}

export function newTabLinkProps(href: string): {
  readonly target?: '_blank';
  readonly rel?: 'noopener noreferrer';
} {
  if (!opensInNewTabHref(href)) {
    return {};
  }
  return { target: '_blank', rel: 'noopener noreferrer' };
}

/** @deprecated Use {@link newTabLinkProps} */
export function externalLinkProps(
  href: string,
): ReturnType<typeof newTabLinkProps> {
  return newTabLinkProps(href);
}
