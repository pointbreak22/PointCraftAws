import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Locale, contentLocale } from '../../interfaces/locale';
import { localizePath, hasRomanian } from '../../shared/locale-path';
import { LocaleStore } from '../../stores/locale.store';
import {
  CONTACT_LINKS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  GITHUB_URL,
  OG_IMAGE,
  OG_IMAGE_DESIGN,
  OG_IMAGE_SIZE,
  AREA_SERVED,
  ORGANIZATION_ID,
  SITE_ADDRESS,
  SITE_ALTERNATE_NAMES,
  SITE_LOGO,
  SITE_NAME,
  SITE_URL,
} from './site';

export interface SeoData {
  title: string;
  description: string;
  /** Locale-independent path of the page, e.g. '/' or '/services/web-services'. */
  path: string;
  type?: 'website' | 'article';
  /** Search phrases for <meta name="keywords"> (Yandex still reads it) and JSON-LD. */
  keywords?: string[];
  /** Page-specific schema.org nodes, merged into one @graph with the organization node. */
  jsonLd?: object[];
  noindex?: boolean;
  /** Which link-preview card to show: the development one (default) or the design one. */
  section?: 'dev' | 'design';
  /** Page-specific link-preview picture (absolute URL), instead of the site-wide card. */
  image?: { url: string; width: number; height: number; alt: string };
}

const OG_LOCALE: Record<Locale, string> = { ru: 'ru_RU', en: 'en_US', ro: 'ro_MD' };
const LOCALES: Locale[] = ['ru', 'en', 'ro'];

// Per-page <head>: title, description, canonical, hreflang alternates, Open Graph/Twitter and a
// single JSON-LD @graph. Works the same under SSR and in the browser — it only touches the
// document through DOCUMENT/Meta/Title, and replaces its own elements instead of appending.
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly localeStore = inject(LocaleStore);

  update(data: SeoData): void {
    const locale = this.localeStore.locale();
    const url = SITE_URL + localizePath(data.path, locale);
    const isDesign = data.section === 'design';
    const ogImage = data.image?.url ?? (isDesign ? OG_IMAGE_DESIGN : OG_IMAGE)[contentLocale(locale)];
    const ogImageSize = data.image ?? OG_IMAGE_SIZE;

    this.title.setTitle(data.title);
    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ name: 'robots', content: data.noindex ? 'noindex, follow' : 'index, follow' });
    if (data.keywords?.length) this.meta.updateTag({ name: 'keywords', content: data.keywords.join(', ') });
    else this.meta.removeTag('name="keywords"');

    this.meta.updateTag({ property: 'og:type', content: data.type ?? 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:title', content: data.title });
    this.meta.updateTag({ property: 'og:description', content: data.description });
    this.meta.updateTag({ property: 'og:image', content: ogImage });
    this.meta.updateTag({ property: 'og:image:width', content: String(ogImageSize.width) });
    this.meta.updateTag({ property: 'og:image:height', content: String(ogImageSize.height) });
    this.meta.updateTag({ property: 'og:image:alt', content: data.image?.alt ?? `${SITE_NAME} — ${isDesign ? this.localeStore.t().design.footerTagline : this.localeStore.t().seo.organizationDescription}` });
    this.meta.updateTag({ property: 'og:locale', content: OG_LOCALE[locale] });
    const locales = hasRomanian(data.path) ? LOCALES : LOCALES.filter((l) => l !== 'ro');
    for (const tag of this.meta.getTags("property='og:locale:alternate'")) this.meta.removeTagElement(tag);
    for (const alternate of locales.filter((l) => l !== locale)) {
      this.meta.addTag({ property: 'og:locale:alternate', content: OG_LOCALE[alternate] });
    }
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: data.title });
    this.meta.updateTag({ name: 'twitter:description', content: data.description });
    this.meta.updateTag({ name: 'twitter:image', content: ogImage });

    this.setLink('canonical', null, data.noindex ? null : url);
    for (const alternate of LOCALES) {
      const exists = locales.includes(alternate);
      this.setLink('alternate', alternate, data.noindex || !exists ? null : SITE_URL + localizePath(data.path, alternate));
    }
    this.setLink('alternate', 'x-default', data.noindex ? null : SITE_URL + localizePath(data.path, 'ru'));

    this.setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [this.organization(locale), ...(data.jsonLd ?? [])],
    });
  }

  private organization(locale: Locale): object {
    return {
      '@type': 'ProfessionalService',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: SITE_URL + localizePath('/', locale),
      logo: SITE_LOGO,
      image: SITE_LOGO,
      description: this.localeStore.t().seo.organizationDescription,
      sameAs: [GITHUB_URL, CONTACT_LINKS.telegram],
      telephone: CONTACT_PHONE,
      email: CONTACT_EMAIL,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: CONTACT_PHONE,
        email: CONTACT_EMAIL,
        contactType: 'customer service',
        availableLanguage: ['ru', 'en', 'ro'],
      },
      address: SITE_ADDRESS,
      areaServed: AREA_SERVED,
      availableLanguage: ['ru', 'en', 'ro'],
      knowsAbout: [
        'Web design', 'UI/UX design', 'Logo design', 'Brand identity', 'Graphic design', 'Presentation design', 'Packaging design',
        'Web development', 'SaaS', 'Marketplaces', 'E-commerce', 'Real-time applications', 'SignalR', 'WebRTC',
        'Desktop applications', 'Avalonia', 'WPF', '.NET MAUI', 'Mobile applications', 'React Native', 'Flutter',
        '.NET', 'ASP.NET Core', 'Angular', 'React', 'Next.js', 'Vue', 'Node.js', 'NestJS', 'PostgreSQL', 'SSR', 'SEO',
        'Web scraping', '1C integration', 'CRM integration', 'Telegram bots', 'AI integration', 'DevOps', 'Docker',
        'Kubernetes', 'CI/CD',
      ],
    };
  }

  /** Adds, updates or (with href null) removes one <link> owned by this service. */
  private setLink(rel: string, hreflang: string | null, href: string | null): void {
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(graph: object): void {
    let script = this.document.head.querySelector<HTMLScriptElement>('script#seo-jsonld');
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'seo-jsonld';
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    // '<' escaped so no string in the content can close the <script> element early.
    script.textContent = JSON.stringify(graph).replace(/</g, '\\u003c');
  }
}
