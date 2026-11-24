import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import {
  LOCALE_COOKIE,
  resolveLocaleFromAcceptLanguage,
  SET_LOCALE_PARAM,
  SIMULATE_ACCEPT_LANGUAGE_HEADER,
  SIMULATE_ACCEPT_LANGUAGE_PARAM,
} from '@/i18n/detectLocale';
import {
  defaultLocale,
  isLocale,
  localeInfo,
  type Locale,
} from '@/i18n/locales';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!(LOCALE_HOME_PATHS as readonly string[]).includes(pathname)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  const pathLocale = localeFromPathname(pathname);
  if (!pathLocale) return NextResponse.next();

  const explicitLocale = url.searchParams.get(SET_LOCALE_PARAM);
  if (explicitLocale && isLocale(explicitLocale)) {
    const targetPath = localeInfo[explicitLocale].path;
    stripLocaleQueryParams(url);
    url.pathname = targetPath;

    if (pathname === targetPath && url.search === '') {
      const res = NextResponse.next();
      setLocaleCookie(res, explicitLocale);
      return res;
    }

    const res = NextResponse.redirect(url);
    setLocaleCookie(res, explicitLocale);
    return res;
  }

  if (pathname === '/pt-br' || pathname === '/es') {
    const res = NextResponse.next();
    setLocaleCookie(res, pathLocale);
    return res;
  }

  const cookieValue = request.cookies.get(LOCALE_COOKIE)?.value;
  const savedLocale = cookieValue && isLocale(cookieValue) ? cookieValue : null;

  if (savedLocale && savedLocale !== defaultLocale) {
    const res = NextResponse.redirect(
      new URL(localeInfo[savedLocale].path, request.url),
    );
    setLocaleCookie(res, savedLocale);
    return res;
  }

  if (!savedLocale) {
    const detected = resolveLocaleFromAcceptLanguage(
      readAcceptLanguage(request),
    );
    if (detected !== defaultLocale) {
      const redirectUrl = new URL(localeInfo[detected].path, request.url);
      const res = NextResponse.redirect(redirectUrl);
      setLocaleCookie(res, detected);
      return res;
    }

    const res = NextResponse.next();
    setLocaleCookie(res, defaultLocale);
    return res;
  }

  const res = NextResponse.next();
  setLocaleCookie(res, defaultLocale);
  return res;
}

export const config = {
  matcher: ['/', '/pt-br', '/es'],
};

const LOCALE_HOME_PATHS = ['/', '/pt-br', '/es'] as const;
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function localeFromPathname(pathname: string): Locale | null {
  if (pathname === '/') return 'en';
  if (pathname === '/pt-br') return 'pt-br';
  if (pathname === '/es') return 'es';
  return null;
}

function setLocaleCookie(response: NextResponse, locale: Locale): void {
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: COOKIE_MAX_AGE,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}

function readAcceptLanguage(request: NextRequest): string | null {
  const simulated = request.headers.get(SIMULATE_ACCEPT_LANGUAGE_HEADER);
  if (simulated) {
    return simulated;
  }

  if (process.env.NODE_ENV === 'development') {
    const fromQuery = request.nextUrl.searchParams.get(
      SIMULATE_ACCEPT_LANGUAGE_PARAM,
    );
    if (fromQuery) {
      return fromQuery;
    }
  }

  return request.headers.get('accept-language');
}

function stripLocaleQueryParams(url: URL): void {
  url.searchParams.delete(SET_LOCALE_PARAM);
  url.searchParams.delete(SIMULATE_ACCEPT_LANGUAGE_PARAM);
}
