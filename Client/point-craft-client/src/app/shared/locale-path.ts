import { Locale } from '../interfaces/locale';

// Russian lives at the site root, English under /en, Romanian under /ro (see app.routes.ts), so
// search engines index each language separately. The blog and case studies exist in ru/en only.
export const DEFAULT_LOCALE: Locale = 'ru';

/** URL prefix for a locale: '' for Russian, '/en' for English, '/ro' for Romanian. */
export function localePrefix(locale: Locale): string {
  return locale === 'ru' ? '' : '/' + locale;
}

/** Paths with no Romanian version (blog, case studies). */
export function hasRomanian(path: string): boolean {
  return !(path === '/blog' || path.startsWith('/blog/') || path.startsWith('/projects/'));
}

/** Locale-independent path ('/services/x') → that page's address in `locale` ('/en/services/x'). */
export function localizePath(path: string, locale: Locale): string {
  const prefix = localePrefix(locale);
  if (!prefix) return path || '/';
  return path === '/' || path === '' ? prefix : prefix + path;
}

/** A router URL in either locale → its locale-independent path, without query or fragment. */
export function stripLocale(url: string): string {
  const path = url.split(/[?#]/)[0] || '/';
  for (const prefix of ['/en', '/ro']) {
    if (path === prefix || path === prefix + '/') return '/';
    if (path.startsWith(prefix + '/')) return path.slice(prefix.length);
  }
  return path;
}
