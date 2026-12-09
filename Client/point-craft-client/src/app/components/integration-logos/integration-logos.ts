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
      .map((item) => ({
        name: typeof item.name === 'string' ? item.name : item.name[locale],
        color: item.color,
        icon: item.icon,
        mono: item.mono,
      }));
  });
}
