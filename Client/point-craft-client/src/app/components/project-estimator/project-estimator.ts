import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../icon/icon';
import {
  ESTIMATOR_ADDONS,
  ESTIMATOR_PROJECTS,
  ESTIMATOR_SIZES,
  ESTIMATOR_TEXT,
  RANGE_FACTOR,
} from '../../i18n/estimator';
import { formatPrice } from '../../shared/price-format';
import { CurrencyStore } from '../../stores/currency.store';
import { EstimateStore } from '../../stores/estimate.store';
import { LocaleStore } from '../../stores/locale.store';

// Project calculator on /prices: type → extras → scope → rough budget and timeline, then hands
// the choice to the contact form (EstimateStore) so the visitor doesn't retype it.
@Component({
  selector: 'app-project-estimator',
  imports: [Icon],
  templateUrl: './project-estimator.html',
  styleUrl: './project-estimator.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectEstimator {
  private readonly localeStore = inject(LocaleStore);
  private readonly currencyStore = inject(CurrencyStore);
  private readonly estimateStore = inject(EstimateStore);
  private readonly router = inject(Router);

  protected readonly text = computed(() => ESTIMATOR_TEXT[this.localeStore.locale()]);
  protected readonly projectId = signal(ESTIMATOR_PROJECTS[0].id);
  protected readonly addonIds = signal<string[]>([]);
  protected readonly sizeId = signal(ESTIMATOR_SIZES[0].id);

  private readonly project = computed(() => ESTIMATOR_PROJECTS.find((p) => p.id === this.projectId()) ?? ESTIMATOR_PROJECTS[0]);
  private readonly size = computed(() => ESTIMATOR_SIZES.find((s) => s.id === this.sizeId()) ?? ESTIMATOR_SIZES[0]);

  protected readonly projects = computed(() => {
    const locale = this.localeStore.locale();
    return ESTIMATOR_PROJECTS.map((p) => ({ id: p.id, label: p.text[locale] }));
  });

  protected readonly addons = computed(() => {
    const locale = this.localeStore.locale();
    const included = this.project().includes;
    const selected = this.addonIds();
    return ESTIMATOR_ADDONS.map((a) => ({
      id: a.id,
      label: a.text[locale],
      included: included.includes(a.id),
      checked: included.includes(a.id) || selected.includes(a.id),
      price: '+' + formatPrice(a.price, this.currencyStore.currency(), locale),
    }));
  });

  protected readonly sizes = computed(() => {
    const locale = this.localeStore.locale();
    return ESTIMATOR_SIZES.map((s) => ({ id: s.id, ...s.text[locale] }));
  });

  private readonly chosenAddons = computed(() =>
    ESTIMATOR_ADDONS.filter((a) => this.addonIds().includes(a.id) && !this.project().includes.includes(a.id)),
  );

  protected readonly estimate = computed(() => {
    const project = this.project();
    const factor = this.size().factor;
    const base = (project.from + this.chosenAddons().reduce((sum, a) => sum + a.price, 0)) * factor;
    const low = Math.floor(base / 50) * 50;
    const high = Math.ceil((base * RANGE_FACTOR) / 50) * 50;
    const weeksBase = (project.weeks + this.chosenAddons().reduce((sum, a) => sum + a.weeks, 0)) * factor;
    const locale = this.localeStore.locale();
    const currency = this.currencyStore.currency();
    return {
      price: `${formatPrice(low, currency, locale)} – ${formatPrice(high, currency, locale)}`,
      term: this.text().weeks(Math.max(1, Math.round(weeksBase)), Math.max(1, Math.ceil(weeksBase * 1.3))),
    };
  });

  protected selectProject(id: string): void {
    this.projectId.set(id);
  }

  protected toggleAddon(id: string): void {
    this.addonIds.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  protected selectSize(id: string): void {
    this.sizeId.set(id);
  }

  protected send(): void {
    const locale = this.localeStore.locale();
    const text = this.text();
    const project = this.project().text[locale];
    const addons = this.addons().filter((a) => a.checked).map((a) => a.label);
    const lines = [
      `${text.messageIntro}: ${project}`,
      addons.length ? `${text.messageAddons}: ${addons.join(', ')}` : '',
      `${text.messageSize}: ${this.size().text[locale].title}`,
      `${text.messageEstimate}: ${this.estimate().price}, ${this.estimate().term}`,
      '',
    ].filter((line, i, all) => line !== '' || i === all.length - 1);
    this.estimateStore.setDraft(project, lines.join('\n'));
    void this.router.navigate([this.localeStore.home()], { fragment: 'contact' });
  }
}
