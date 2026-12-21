import { ChangeDetectionStrategy, Component, RESPONSE_INIT, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactSection } from '../../components/contact-section/contact-section';
import { Icon } from '../../components/icon/icon';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { SiteHeader } from '../../components/site-header/site-header';
import { SeoService } from '../../core/seo/seo.service';
import { AREA_SERVED, ORGANIZATION_ID, SITE_URL } from '../../core/seo/site';
import { breadcrumbJsonLd } from '../../core/seo/structured-data';
import { DESIGN_SERVICE_DETAILS } from '../../i18n/design-service-details';
import { DESIGN_SERVICES, findDesignService } from '../../i18n/design-services';
import { localizePath } from '../../shared/locale-path';
import { LocaleStore } from '../../stores/locale.store';

// /design/:slug (and /en/design/:slug) — one SSR page per design service, so each ranks for its own
// queries. Static content, laid out like the development ServicePage, with the design contact form.
@Component({
  selector: 'app-design-service-page',
  imports: [SiteHeader, SiteFooter, ContactSection, Icon, RouterLink],
  templateUrl: './design-service-page.html',
  styleUrl: './design-service-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesignServicePage {
  private readonly localeStore = inject(LocaleStore);
  private readonly seo = inject(SeoService);
  private readonly responseInit = inject(RESPONSE_INIT, { optional: true });

  /** Bound from the :slug route param (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly t = this.localeStore.t;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly designHome = computed(() => this.prefix() + '/design');

  protected readonly service = computed(() => {
    const service = findDesignService(this.slug());
    const details = DESIGN_SERVICE_DETAILS[this.slug()];
    if (!service || !details) return null;
    const locale = this.localeStore.locale();
    return { slug: service.slug, icon: service.icon, ...service.text[locale], ...details[locale] };
  });

  protected readonly otherServices = computed(() => {
    const locale = this.localeStore.locale();
    return DESIGN_SERVICES.filter((service) => service.slug !== this.slug()).map((service) => ({
      slug: service.slug,
      icon: service.icon,
      title: service.text[locale].title,
    }));
  });

  constructor() {
    effect(() => {
      const service = this.service();
      const t = this.t();
      const path = `/design/${this.slug()}`;

      if (!service) {
        if (this.responseInit) this.responseInit.status = 404;
        this.seo.update({ title: t.detail.notFoundTitle, description: t.detail.notFoundText, path, noindex: true, section: 'design' });
        return;
      }

      const locale = this.localeStore.locale();
      const url = SITE_URL + localizePath(path, locale);
      this.seo.update({
        title: `${service.seoTitle} | ${t.design.titleSuffix}`,
        description: service.seoDescription,
        keywords: service.keywords,
        path,
        section: 'design',
        jsonLd: [
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: service.title,
            alternateName: service.seoTitle,
            serviceType: service.title,
            description: service.seoDescription,
            url,
            inLanguage: locale,
            areaServed: AREA_SERVED,
            audience: { '@type': 'Audience', audienceType: service.audience },
            keywords: service.keywords.join(', '),
            provider: { '@id': ORGANIZATION_ID },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: t.design.deliverables,
              itemListElement: service.deliverables.map((item) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: item },
              })),
            },
          },
          breadcrumbJsonLd([{ name: t.design.crumb, path: '/design' }, { name: service.title }], locale),
        ],
      });
    });
  }
}
