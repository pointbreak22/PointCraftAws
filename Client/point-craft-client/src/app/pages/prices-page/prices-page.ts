import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../components/icon/icon';
import { ProjectEstimator } from '../../components/project-estimator/project-estimator';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { SiteHeader } from '../../components/site-header/site-header';
import { SeoService } from '../../core/seo/seo.service';
import { ORGANIZATION_ID, SITE_URL } from '../../core/seo/site';
import { breadcrumbJsonLd } from '../../core/seo/structured-data';
import { PRICE_CURRENCY, PRICE_GROUPS, PRICES_TEXT, PRICES_UPDATED } from '../../i18n/prices';
import { formatBlogDate } from '../../shared/blog-date';
import { CURRENCIES, Currency, formatPrice } from '../../shared/price-format';
import { CurrencyStore } from '../../stores/currency.store';
import { hasRomanian, localizePath } from '../../shared/locale-path';
import { LocaleStore } from '../../stores/locale.store';

// /prices (and /en/prices) — the price list. Static content from i18n/prices.ts.
@Component({
  selector: 'app-prices-page',
  imports: [SiteHeader, SiteFooter, Icon, RouterLink, ProjectEstimator],
  templateUrl: './prices-page.html',
  styleUrl: './prices-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PricesPage {
  private readonly localeStore = inject(LocaleStore);
  private readonly seo = inject(SeoService);
  private readonly currencyStore = inject(CurrencyStore);

  protected readonly currencies = CURRENCIES;
  protected readonly currency = this.currencyStore.currency;

  protected readonly t = this.localeStore.t;
  protected readonly home = this.localeStore.home;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly text = computed(() => PRICES_TEXT[this.localeStore.locale()]);
  protected readonly updated = computed(() => formatBlogDate(PRICES_UPDATED, this.localeStore.locale()));

  protected readonly groups = computed(() => {
    const locale = this.localeStore.locale();
    const currency = this.currency();
    return PRICE_GROUPS.map((group) => ({
      id: group.id,
      icon: group.icon,
      ...group.text[locale],
      items: group.items.map((item) => ({
        id: item.id,
        from: item.from,
        price: item.from === undefined ? null : formatPrice(item.from, currency, locale),
        per: item.per ?? null,
        badges: item.badges?.[locale] ?? [],
        href: item.href ? (hasRomanian(item.href) ? this.localeStore.prefix() : this.localeStore.contentPrefix()) + item.href : null,
        ...item.text[locale],
      })),
    }));
  });

  protected setCurrency(currency: Currency): void {
    this.currencyStore.setCurrency(currency);
  }

  constructor() {
    effect(() => {
      const t = this.t();
      const text = this.text();
      const locale = this.localeStore.locale();
      const url = SITE_URL + localizePath('/prices', locale);
      this.seo.update({
        title: text.title,
        description: text.description,
        path: '/prices',
        jsonLd: [
          {
            '@type': 'OfferCatalog',
            '@id': `${url}#prices`,
            name: text.heading,
            url,
            itemListElement: this.groups().map((group) => ({
              '@type': 'OfferCatalog',
              name: group.title,
              itemListElement: group.items.map((item) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: item.title, description: item.includes, provider: { '@id': ORGANIZATION_ID } },
                ...(item.from === undefined
                  ? {}
                  : { priceSpecification: { '@type': 'PriceSpecification', minPrice: item.from, priceCurrency: PRICE_CURRENCY } }),
              })),
            })),
          },
          {
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: text.faq.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
          breadcrumbJsonLd([{ name: t.nav.home, path: '/' }, { name: text.heading }], locale),
        ],
      });
    });
  }
}
