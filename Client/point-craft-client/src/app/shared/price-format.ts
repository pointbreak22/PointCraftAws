import { Locale } from '../interfaces/locale';

export type Currency = 'USD' | 'EUR' | 'MDL';
export const CURRENCIES: Currency[] = ['USD', 'EUR', 'MDL'];

// Prices are stored in USD. Conversion uses the National Bank of Moldova official rates
// (21.12.2026: 1 USD = 18.7568 MDL, 1 EUR = 20.0942 MDL). Update together with the prices in i18n/prices.ts.
const USD_TO: Record<Currency, number> = {
  USD: 1,
  EUR: 18.7568 / 20.0942,
  MDL: 18.7568,
};

const INTL_LOCALE: Record<string, string> = { ru: 'ru-RU', en: 'en-US', ro: 'ro-MD' };

/** Converts a USD amount and rounds it to a tidy step for the target currency. */
export function convertPrice(usd: number, currency: Currency): number {
  const raw = usd * USD_TO[currency];
  if (currency === 'USD') return raw;
  const step = currency === 'EUR' ? (raw < 100 ? 5 : 10) : raw < 1000 ? 10 : 50;
  return Math.max(step, Math.round(raw / step) * step);
}

export function formatPrice(usd: number, currency: Currency, locale: Locale): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: 'currency',
    currency,
    currencyDisplay: currency === 'MDL' ? 'code' : 'symbol',
    maximumFractionDigits: 0,
  }).format(convertPrice(usd, currency));
}
