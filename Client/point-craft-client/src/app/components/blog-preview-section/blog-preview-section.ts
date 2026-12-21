import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';
import { BLOG_POSTS } from '../../i18n/blog-posts';
import { RevealOnScroll } from '../../shared/reveal-on-scroll.directive';
import { contentLocale } from '../../interfaces/locale';
import { LocaleStore } from '../../stores/locale.store';

// Home-page teaser of the blog: the most searched-for articles, linking to /blog/:slug and /blog.
// Order of FEATURED is the order on the page; slugs must exist in i18n/blog-posts.ts.
const FEATURED = ['online-store-development-cost', 'telegram-bot-development-cost', 'how-to-write-technical-specification'];

@Component({
  selector: 'app-blog-preview-section',
  imports: [Icon, RouterLink, RevealOnScroll],
  templateUrl: './blog-preview-section.html',
  styleUrl: './blog-preview-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogPreviewSection {
  private readonly localeStore = inject(LocaleStore);
  protected readonly t = this.localeStore.t;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly contentPrefix = this.localeStore.contentPrefix;

  protected readonly posts = computed(() => {
    const locale = this.localeStore.locale();
    return FEATURED.map((slug) => BLOG_POSTS.find((post) => post.slug === slug))
      .filter((post) => post !== undefined)
      .map((post) => ({ slug: post.slug, icon: post.icon, ...post.text[contentLocale(locale)] }));
  });
}
