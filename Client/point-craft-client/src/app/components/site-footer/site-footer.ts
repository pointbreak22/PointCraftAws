import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_EMAIL, CONTACT_LINKS, CONTACT_PHONE_DISPLAY, GITHUB_URL } from '../../core/seo/site';
import { BLOG_POSTS } from '../../i18n/blog-posts';
import { DESIGN_SERVICES } from '../../i18n/design-services';
import { RANKED_PROJECT_IDEAS } from '../../i18n/project-ideas';
import { ContentStore } from '../../stores/content.store';
import { LocaleStore } from '../../stores/locale.store';
import { Icon } from '../icon/icon';
import { QuickContact } from '../quick-contact/quick-contact';
import { contentLocale } from '../../interfaces/locale';
import { SectionSwitch } from '../section-switch/section-switch';

// Lists every service, project, idea and blog page, so each one is linked from every page of the site —
// crawlers find them all even before the sitemap is read. On design pages (section="design") it lists only
// the design services: the two sections share nothing but the SectionSwitch card at the top.
@Component({
  selector: 'app-site-footer',
  imports: [NgOptimizedImage, RouterLink, Icon, QuickContact, SectionSwitch],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  private readonly localeStore = inject(LocaleStore);
  protected readonly contentStore = inject(ContentStore);
  protected readonly year = new Date().getFullYear();
  readonly section = input<'dev' | 'design'>('dev');
  protected readonly isDesign = computed(() => this.section() === 'design');
  protected readonly logoLink = computed(() => (this.isDesign() ? this.prefix() + '/design' : this.home()));
  protected readonly designServices = computed(() => {
    const locale = this.localeStore.locale();
    return DESIGN_SERVICES.map((service) => ({ slug: service.slug, title: service.text[locale].title }));
  });
  protected readonly t = this.localeStore.t;
  protected readonly home = this.localeStore.home;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly contentPrefix = this.localeStore.contentPrefix;
  protected readonly githubUrl = GITHUB_URL;
  protected readonly links = CONTACT_LINKS;
  protected readonly phoneDisplay = CONTACT_PHONE_DISPLAY;
  protected readonly email = CONTACT_EMAIL;
  protected readonly ideas = computed(() => {
    const locale = this.localeStore.locale();
    return RANKED_PROJECT_IDEAS.map((idea) => ({ slug: idea.slug, title: idea.text[locale].title }));
  });
  protected readonly posts = computed(() => {
    const locale = this.localeStore.locale();
    return BLOG_POSTS.map((post) => ({ slug: post.slug, title: post.text[contentLocale(locale)].title }));
  });
}
