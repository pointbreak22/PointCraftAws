import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactSection } from '../../components/contact-section/contact-section';
import { Icon } from '../../components/icon/icon';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { SiteHeader } from '../../components/site-header/site-header';
import { SeoService } from '../../core/seo/seo.service';
import { BRAND_KEYWORDS, ORGANIZATION_ID, SITE_URL } from '../../core/seo/site';
import {
  DESIGNER_BEHANCE_URL,
  DESIGN_PORTFOLIO,
  PORTFOLIO_COVER_SIZE,
  portfolioCoverUrl,
  portfolioShotUrl,
} from '../../i18n/design-portfolio';
import { DESIGN_SERVICES } from '../../i18n/design-services';
import { localizePath } from '../../shared/locale-path';
import { RevealOnScroll } from '../../shared/reveal-on-scroll.directive';
import { Spotlight } from '../../shared/spotlight.directive';
import { LocaleStore } from '../../stores/locale.store';

// /design (and /en/design) — the design section's home: services, process, FAQ and its own contact
// form. Static content (i18n/design-services.ts + translations.ts `design`), so no API call to render.
// It shares nothing with the development pages except the SectionSwitch card in the footer.
@Component({
  selector: 'app-design-landing',
  imports: [SiteHeader, SiteFooter, ContactSection, Icon, RouterLink, RevealOnScroll, Spotlight],
  templateUrl: './design-landing.html',
  styleUrl: './design-landing.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesignLanding {
  private readonly seo = inject(SeoService);
  private readonly localeStore = inject(LocaleStore);

  protected readonly t = this.localeStore.t;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly designHome = computed(() => this.prefix() + '/design');

  protected readonly services = computed(() => {
    const locale = this.localeStore.locale();
    return DESIGN_SERVICES.map((service) => ({ slug: service.slug, icon: service.icon, ...service.text[locale] }));
  });

  // Portfolio («Работы»): cards with a local cover; a card opens its shots in a modal <dialog>.
  protected readonly coverSize = PORTFOLIO_COVER_SIZE;
  protected readonly behanceProfile = DESIGNER_BEHANCE_URL;
  protected readonly coverUrl = portfolioCoverUrl;
  protected readonly shotUrl = portfolioShotUrl;
  protected readonly works = computed(() => {
    const locale = this.localeStore.locale();
    return DESIGN_PORTFOLIO.map((work) => ({
      slug: work.slug,
      behanceUrl: work.behanceUrl,
      coverAlt: work.coverAlt[locale],
      service: this.services().find((service) => service.slug === work.service),
      shots: work.shots.map((shot) => ({ width: shot.width, height: shot.height, caption: shot.caption[locale] })),
      ...work.text[locale],
    }));
  });
  private readonly openSlug = signal<string | null>(null);
  protected readonly openWork = computed(() => this.works().find((work) => work.slug === this.openSlug()) ?? null);
  private readonly gallery = viewChild<ElementRef<HTMLDialogElement>>('gallery');

  protected openGallery(slug: string): void {
    this.openSlug.set(slug);
    const dialog = this.gallery()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }

  protected closeGallery(): void {
    this.gallery()?.nativeElement.close();
  }

  /** Clicks on the backdrop (the <dialog> itself, outside its content) close it. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeGallery();
  }

  constructor() {
    effect(() => {
      const t = this.t();
      const locale = this.localeStore.locale();
      const path = '/design';
      const url = SITE_URL + localizePath(path, locale);

      this.seo.update({
        title: t.design.homeTitle,
        description: t.design.homeDescription,
        path,
        section: 'design',
        keywords: [...t.design.homeKeywords, ...BRAND_KEYWORDS.slice(0, 2)],
        jsonLd: [
          {
            '@type': 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: t.design.homeTitle,
            description: t.design.homeDescription,
            inLanguage: locale,
            about: { '@id': ORGANIZATION_ID },
          },
          {
            '@type': 'OfferCatalog',
            name: t.design.servicesHeading,
            itemListElement: this.services().map((service, index) => ({
              '@type': 'Offer',
              position: index + 1,
              itemOffered: {
                '@type': 'Service',
                name: service.title,
                description: service.description,
                serviceType: service.title,
                url: SITE_URL + localizePath(`/design/${service.slug}`, locale),
                provider: { '@id': ORGANIZATION_ID },
              },
            })),
          },
          {
            '@type': 'ItemList',
            name: t.design.portfolioHeading,
            itemListElement: this.works().map((work, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'CreativeWork',
                name: work.title,
                description: work.description,
                genre: work.category,
                keywords: work.tags.join(', '),
                image: SITE_URL + portfolioCoverUrl(work.slug),
                url: work.behanceUrl,
                creator: { '@id': ORGANIZATION_ID },
              },
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: t.design.faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
        ],
      });
    });
  }
}
