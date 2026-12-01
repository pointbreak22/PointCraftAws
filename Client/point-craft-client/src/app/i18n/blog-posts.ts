import { Locale } from '../interfaces/locale';

/** What the blog index, the footer and the "other articles" list need — kept small. */
export interface BlogPostText {
  /** Card title and the H1 of the article page. */
  title: string;
  /** One or two sentences for the card on the blog index. */
  summary: string;
}

export interface BlogPost {
  slug: string;
  /** ISO date (YYYY-MM-DD): datePublished in the Article schema and the date shown on the page. */
  published: string;
  /** ISO date of the last meaningful edit; defaults to `published`. */
  updated?: string;
  /** Symbol id in public/svg/icons.svg. */
  icon: string;
  /** Slugs of the CMS services the article leads to (linked from the article page). */
  services: string[];
  /** Slugs of /ideas/:slug pages the article leads to. */
  ideas: string[];
  text: Record<Locale, BlogPostText>;
}

// Blog (/blog, /blog/:slug): articles that answer what clients type into Google and Yandex before
// ordering development, each ending with a call to get in touch. Static content (not in the CMS)
// so it is always in the server-rendered HTML; the long texts live in blog-post-details.ts, which
// only the lazy article page imports. Newest first. When adding or renaming a slug, also update
// that file and BlogSlugs in Api/.../Controllers/SeoController.cs (sitemap).
// Never promise fixed timelines or prices here: the owner wants neither on the site — cost and
// time are "depends on the spec", estimated after a call.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'telegram-bot-development-cost',
    published: '2026-12-01',
    icon: 'send',
    services: ['automation-parsing', 'web-services'],
    ideas: ['telegram-mini-app', 'ai-assistant'],
    text: {
      ru: {
        title: 'Сколько стоит разработать Telegram-бота и от чего зависит цена',
        summary:
          'Разбираем, из чего складывается стоимость бота: сценарии, оплата, админ-панель, интеграции и ИИ. И как не переплатить за функции, которые не нужны.',
      },
      en: {
        title: 'How much does a Telegram bot cost and what drives the price',
        summary:
          'What the cost of a bot is made of: flows, payments, an admin panel, integrations and AI — and how to avoid paying for features you do not need.',
      },
    },
  },
  {
    slug: 'how-to-build-mvp',
    published: '2026-12-01',
    icon: 'zap',
    services: ['web-services', 'marketplaces-ecommerce'],
    ideas: ['client-portal', 'online-booking'],
    text: {
      ru: {
        title: 'Как сделать MVP для стартапа: пошаговый план без лишних трат',
        summary:
          'Что такое MVP на практике, как выбрать функции для первой версии, на чём его собрать и что делать после запуска, чтобы продукт рос, а не переписывался.',
      },
      en: {
        title: 'How to build an MVP for a startup: a step-by-step plan',
        summary:
          'What an MVP really is, how to pick features for the first version, what to build it with, and what to do after launch so the product grows instead of being rewritten.',
      },
    },
  },
  {
    slug: 'website-builder-vs-custom-website',
    published: '2026-12-01',
    icon: 'layers',
    services: ['web-services', 'seo-performance', 'marketplaces-ecommerce'],
    ideas: ['client-portal', '1c-crm-integration'],
    text: {
      ru: {
        title: 'Сайт на конструкторе или на заказ: что выбрать бизнесу',
        summary:
          'Честное сравнение Tilda, Wix и других конструкторов с разработкой на заказ: где конструктора хватит, а где он начнёт мешать продажам и SEO.',
      },
      en: {
        title: 'Website builder or custom website: what should a business choose',
        summary:
          'An honest comparison of Tilda, Wix and other builders with custom development: when a builder is enough and when it starts holding back sales and SEO.',
      },
    },
  },
  {
    slug: 'custom-crm-vs-ready-made',
    published: '2026-12-01',
    icon: 'database',
    services: ['web-services', 'automation-parsing'],
    ideas: ['custom-crm', '1c-crm-integration'],
    text: {
      ru: {
        title: 'Своя CRM или готовая (amoCRM, Битрикс24): когда разработка окупается',
        summary:
          'Когда готовой CRM достаточно, а когда бизнес начинает подстраиваться под программу. Признаки, что пора делать свою систему или хотя бы интеграцию.',
      },
      en: {
        title: 'Custom CRM or an off-the-shelf one: when building your own pays off',
        summary:
          'When a ready-made CRM is enough, and when the business starts bending to the software. Signs it is time for your own system — or at least an integration.',
      },
    },
  },
];

export function findBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
