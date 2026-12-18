import type { Locale } from '../config/site';
import { translations } from './translations';

export function getTranslations(locale: Locale) {
  return translations[locale];
}

export function getLocaleFromPathname(pathname: string): Locale {
  return pathname === '/zh' || pathname.startsWith('/zh/') ? 'zh' : 'en';
}

export function localizedPath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') {
    return normalized;
  }
  return normalized === '/' ? '/zh/' : `/zh${normalized}`;
}

export function getAlternateLocalePath(pathname: string, targetLocale: Locale): string {
  let clean = pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '');
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  if (clean === '') {
    clean = '/';
  }

  let basePath = clean;
  if (clean === '/zh') {
    basePath = '/';
  } else if (clean.startsWith('/zh/')) {
    basePath = clean.slice(3);
  }

  return localizedPath(basePath, targetLocale);
}
