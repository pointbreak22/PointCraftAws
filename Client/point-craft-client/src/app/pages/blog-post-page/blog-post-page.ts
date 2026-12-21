import { ChangeDetectionStrategy, Component, RESPONSE_INIT, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../components/icon/icon';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { SiteHeader } from '../../components/site-header/site-header';
import { SeoService } from '../../core/seo/seo.service';
import { OG_IMAGE, ORGANIZATION_ID, SITE_URL } from '../../core/seo/site';
import { breadcrumbJsonLd } from '../../core/seo/structured-data';
import { BLOG_POST_DETAILS } from '../../i18n/blog-post-details';
import { BLOG_POSTS, findBlogPost } from '../../i18n/blog-posts';
import { findProjectIdea } from '../../i18n/project-ideas';
import { formatBlogDate } from '../../shared/blog-date';
import { localizePath } from '../../shared/locale-path';
import { ContentStore } from '../../stores/content.store';
import { contentLocale } from '../../interfaces/locale';
import { LocaleStore } from '../../stores/locale.store';

// /blog/:slug (and /en/blog/:slug) — one article. Static content from i18n/blog-posts.ts and
// i18n/blog-post-details.ts, so the page needs no API call to render. Ends with a call to get in
// touch, and links to the related services and idea pages.
@Component({
  selector: 'app-blog-post-page',
  imports: [SiteHeader, SiteFooter, Icon, RouterLink],
  templateUrl: './blog-post-page.html',
  styleUrl: './blog-post-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogPostPage {
  private readonly contentStore = inject(ContentStore);
  private readonly localeStore = inject(LocaleStore);
  private readonly seo = inject(SeoService);
  private readonly responseInit = inject(RESPONSE_INIT, { optional: true });

  /** Bound from the :slug route param (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly t = this.localeStore.t;
  protected readonly home = this.localeStore.home;
  protected readonly prefix = this.localeStore.prefix;

  protected readonly post = computed(() => {
    const post = findBlogPost(this.slug());
    const details = BLOG_POST_DETAILS[this.slug()];
    if (!post || !details) return null;
    const locale = this.localeStore.locale();
    const updated = post.updated && post.updated !== post.published ? post.updated : null;
    return {
      ...post,
      ...post.text[contentLocale(locale)],
      ...details[contentLocale(locale)],
      date: formatBlogDate(post.published, locale),
      updatedDate: updated ? formatBlogDate(updated, locale) : null,
    };
  });

  /** CMS services the article leads to, once the service list has loaded. */
  protected readonly relatedServices = computed(() => {
    const slugs = findBlogPost(this.slug())?.services ?? [];
    return this.contentStore.services().filter((service) => slugs.includes(service.slug));
  });

  protected readonly relatedIdeas = computed(() => {
    const locale = this.localeStore.locale();
    return (findBlogPost(this.slug())?.ideas ?? [])
      .map((slug) => findProjectIdea(slug))
      .filter((idea) => !!idea)
      .map((idea) => ({ slug: idea.slug, title: idea.text[locale].title }));
  });

  protected readonly otherPosts = computed(() => {
    const locale = this.localeStore.locale();
    return BLOG_POSTS.filter((post) => post.slug !== this.slug()).map((post) => ({ slug: post.slug, title: post.text[contentLocale(locale)].title }));
  });

  constructor() {
    effect(() => {
      const post = this.post();
      const t = this.t();
      const path = `/blog/${this.slug()}`;

      if (!post) {
        if (this.responseInit) this.responseInit.status = 404;
        this.seo.update({ title: t.detail.notFoundTitle, description: t.detail.notFoundText, path, noindex: true });
        return;
      }

      const locale = this.localeStore.locale();
      const url = SITE_URL + localizePath(path, locale);
      this.seo.update({
        title: `${post.seoTitle} | ${t.blog.titleSuffix}`,
        description: post.seoDescription,
        keywords: post.keywords,
        path,
        type: 'article',
        jsonLd: [
          {
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            headline: post.title,
            description: post.seoDescription,
            image: OG_IMAGE[contentLocale(locale)],
            datePublished: post.published,
            dateModified: post.updated ?? post.published,
            inLanguage: locale,
            keywords: post.keywords.join(', '),
            articleSection: t.blog.heading,
            url,
            mainEntityOfPage: url,
            author: { '@id': ORGANIZATION_ID },
            publisher: { '@id': ORGANIZATION_ID },
            isPartOf: { '@id': `${SITE_URL + localizePath('/blog', locale)}#blog` },
          },
          {
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: post.faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
          breadcrumbJsonLd(
            [
              { name: t.nav.home, path: '/' },
              { name: t.blog.heading, path: '/blog' },
              { name: post.title },
            ],
            locale,
          ),
        ],
      });
    });
  }
}
