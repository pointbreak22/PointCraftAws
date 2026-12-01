import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_LINKS, CONTACT_PHONE_DISPLAY, GITHUB_URL } from '../../core/seo/site';
import { BLOG_POSTS } from '../../i18n/blog-posts';
import { RANKED_PROJECT_IDEAS } from '../../i18n/project-ideas';
import { ContentStore } from '../../stores/content.store';
import { LocaleStore } from '../../stores/locale.store';
import { Icon } from '../icon/icon';
import { QuickContact } from '../quick-contact/quick-contact';

// Lists every service, project, idea and blog page, so each one is linked from every page of the site —
// crawlers find them all even before the sitemap is read.
@Component({
  selector: 'app-site-footer',
  imports: [NgOptimizedImage, RouterLink, Icon, QuickContact],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  private readonly localeStore = inject(LocaleStore);
  protected readonly contentStore = inject(ContentStore);
  protected readonly year = new Date().getFullYear();
  protected readonly t = this.localeStore.t;
  protected readonly home = this.localeStore.home;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly githubUrl = GITHUB_URL;
  protected readonly links = CONTACT_LINKS;
  protected readonly phoneDisplay = CONTACT_PHONE_DISPLAY;
  protected readonly ideas = computed(() => {
    const locale = this.localeStore.locale();
    return RANKED_PROJECT_IDEAS.map((idea) => ({ slug: idea.slug, title: idea.text[locale].title }));
  });
  protected readonly posts = computed(() => {
    const locale = this.localeStore.locale();
    return BLOG_POSTS.map((post) => ({ slug: post.slug, title: post.text[locale].title }));
  });
}
