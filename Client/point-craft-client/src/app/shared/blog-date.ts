import { Locale } from '../interfaces/locale';

/** 'YYYY-MM-DD' → '1 декабря 2026 г.' / 'December 1, 2026'. UTC so server and browser agree. */
export function formatBlogDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat({ ru: 'ru-RU', en: 'en-US', ro: 'ro-MD' }[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
