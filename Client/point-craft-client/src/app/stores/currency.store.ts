import { Injectable, afterNextRender, signal } from '@angular/core';
import { CURRENCIES, Currency } from '../shared/price-format';

const STORAGE_KEY = 'pointcraft:currency';
const DEFAULT_CURRENCY: Currency = 'USD';

// Display currency for prices. Server-rendered HTML always uses DEFAULT_CURRENCY; a stored
// choice is applied after hydration (afterNextRender never runs during SSR).
@Injectable({ providedIn: 'root' })
export class CurrencyStore {
  private readonly _currency = signal<Currency>(DEFAULT_CURRENCY);
  readonly currency = this._currency.asReadonly();

  constructor() {
    afterNextRender(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY) as Currency | null;
        if (stored && CURRENCIES.includes(stored)) this._currency.set(stored);
      } catch {
        // Storage unavailable (private mode etc.) — keep the default.
      }
    });
  }

  setCurrency(currency: Currency): void {
    this._currency.set(currency);
    try {
      localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // Ignore: the choice just won't persist.
    }
  }
}
