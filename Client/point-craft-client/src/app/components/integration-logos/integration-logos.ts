import { contentLocale } from '../../interfaces/locale';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Icon } from '../icon/icon';
import { INTEGRATIONS } from '../../i18n/integrations';
import { LocaleStore } from '../../stores/locale.store';

// Logo wall of the services a page's projects connect to (1C, CRMs, payments, marketplaces…).
// Purely presentational: ids come from SERVICE_INTEGRATIONS; unknown ids are skipped.
@Component({
  selector: 'app-integration-logos',
  imports: [Icon],
  templateUrl: './integration-logos.html',
  styleUrl: './integration-logos.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntegrationLogos {
  private readonly localeStore = inject(LocaleStore);
  readonly ids = input.required<string[]>();

  protected readonly t = this.localeStore.t;
  protected readonly items = computed(() => {
    const locale = this.localeStore.locale();
    return this.ids()
      .map((id) => INTEGRATIONS[id])
      .filter((item) => item !== undefined)
      .map((item) => {
        const name = typeof item.name === 'string' ? item.name : item.name[contentLocale(locale)];
        return { name, fontSize: fitFontSize(name), color: item.color, icon: item.icon, mono: item.mono };
      });
  });
}

// A name with a long single word (e.g. "WooCommerce") gets a font size tied to the tile's width
// (container query units), so on narrow phones the word shrinks instead of breaking mid-word.
// ~0.7em covers wide Latin glyphs (W, m) in Inter; 14px (text-sm) stays the cap, 11px the floor.
function fitFontSize(name: string): string | null {
  const longest = Math.max(...name.split(/\s+/).map((word) => word.length));
  if (longest < 7) return null;
  const cqi = Math.floor(1000 / (0.7 * longest)) / 10;
  return `clamp(0.6875rem, ${cqi}cqi, 0.875rem)`;
}
