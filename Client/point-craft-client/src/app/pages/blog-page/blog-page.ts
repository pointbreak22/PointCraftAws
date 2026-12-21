import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../components/icon/icon';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { SiteHeader } from '../../components/site-header/site-header';
import { SeoService } from '../../core/seo/seo.service';
import { ORGANIZATION_ID, SITE_URL } from '../../core/seo/site';
import { breadcrumbJsonLd } from '../../core/seo/structured-data';
import { BLOG_POSTS } from '../../i18n/blog-posts';
import { localizePath } from '../../shared/locale-path';
import { formatBlogDate } from '../../shared/blog-date';
import { contentLocale } from '../../interfaces/locale';
import { LocaleStore } from '../../stores/locale.store';

// /blog (and /en/blog) — the list of articles. Static content from i18n/blog-posts.ts.
@Component({
  selector: 'app-blog-page',
  imports: [SiteHeader, SiteFooter, Icon, RouterLink],
  templateUrl: './blog-page.html',
  styleUrl: './blog-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogPage {
  private readonly localeStore = inject(LocaleStore);
  private readonly seo = inject(SeoService);

  protected readonly t = this.localeStore.t;
  protected readonly home = this.localeStore.home;
  protected readonly prefix = this.localeStore.prefix;

  protected readonly posts = computed(() => {
    const locale = this.localeStore.locale();
    return BLOG_POSTS.map((post) => ({
      slug: post.slug,
      icon: post.icon,
      published: post.published,
      date: formatBlogDate(post.published, locale),
      ...post.text[contentLocale(locale)],
    }));
  });

  constructor() {
    effect(() => {
      const t = this.t();
      const locale = this.localeStore.locale();
      const url = SITE_URL + localizePath('/blog', locale);
      this.seo.update({
        title: t.blog.indexTitle,
        description: t.blog.indexDescription,
        path: '/blog',
        jsonLd: [
          {
            '@type': 'Blog',
            '@id': `${url}#blog`,
            name: t.blog.heading,
            description: t.blog.indexDescription,
            url,
            inLanguage: locale,
            publisher: { '@id': ORGANIZATION_ID },
            blogPost: this.posts().map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.summary,
              datePublished: post.published,
              url: SITE_URL + localizePath(`/blog/${post.slug}`, locale),
            })),
          },
          breadcrumbJsonLd([{ name: t.nav.home, path: '/' }, { name: t.blog.heading }], locale),
        ],
      });
    });
  }
}
