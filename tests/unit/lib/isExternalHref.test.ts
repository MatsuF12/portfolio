import { describe, expect, it } from 'vitest';
import {
  isExternalHref,
  newTabLinkProps,
  opensInNewTabHref,
} from '@/lib/isExternalHref';

describe('isExternalHref', () => {
  it('detects http(s) links as external', () => {
    expect(isExternalHref('https://github.com/hitmain13')).toBe(true);
    expect(isExternalHref('http://example.com')).toBe(true);
  });

  it('treats same-site and special schemes as internal', () => {
    expect(isExternalHref('/fabio-matsumoto-resume.pdf')).toBe(false);
    expect(isExternalHref('mailto:fabio.matsumoto.dev@gmail.com')).toBe(false);
    expect(isExternalHref('#contact')).toBe(false);
  });
});

describe('opensInNewTabHref', () => {
  it('includes PDF assets', () => {
    expect(opensInNewTabHref('/fabio-matsumoto-resume.pdf')).toBe(true);
  });
});

describe('newTabLinkProps', () => {
  it('adds target and rel for external and PDF URLs', () => {
    expect(newTabLinkProps('https://example.com')).toEqual({
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    expect(newTabLinkProps('/fabio-matsumoto-resume.pdf')).toEqual({
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    expect(newTabLinkProps('#contact')).toEqual({});
  });
});
