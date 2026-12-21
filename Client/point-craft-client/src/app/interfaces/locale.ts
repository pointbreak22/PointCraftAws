export type Locale = 'en' | 'ru' | 'ro';

/** Locales the blog and case studies are written in; Romanian pages link to the English ones. */
export type ContentLocale = 'en' | 'ru';

export function contentLocale(locale: Locale): ContentLocale {
  return locale === 'ro' ? 'en' : locale;
}

export interface LocaleOption {
  id: Locale;
  label: string;
}

/** Adds the Romanian version to a ru/en value; a missing translation falls back to English. */
export function withRomanian<T>(base: Record<ContentLocale, T>, ro: T | undefined): Record<Locale, T> {
  return { ...base, ro: ro ?? base.en };
}
