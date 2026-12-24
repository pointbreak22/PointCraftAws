import { ContentLocale } from '../interfaces/locale';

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
  text: Record<ContentLocale, BlogPostText>;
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
    slug: 'online-store-subscription-vs-custom',
    published: '2026-12-24',
    icon: 'cart',
    services: ['marketplaces-ecommerce', 'support-maintenance', 'web-services'],
    ideas: ['1c-crm-integration', 'inventory-management'],
    text: {
      ru: {
        title: 'Интернет-магазин по подписке или на заказ: что выгоднее на 1–3 года',
        summary:
          'Готовая платформа с CRM за ежемесячную плату или свой магазин с разовой оплатой разработки: честный расчёт расходов на год, два и три, и кому что подходит.',
      },
      en: {
        title: 'Subscription online store or a custom one: what pays off over 1–3 years',
        summary:
          'A ready-made platform with a CRM for a monthly fee, or your own store with a one-time development cost: an honest cost comparison over one, two and three years, and who each fits.',
      },
    },
  },
  {
    slug: 'competitor-price-parser-bitrix',
    published: '2026-12-21',
    icon: 'cpu',
    services: ['automation-parsing', 'marketplaces-ecommerce'],
    ideas: ['price-monitoring', 'marketplace-seller-analytics'],
    text: {
      ru: {
        title: 'Парсер цен конкурентов для Битрикс: как устроен и как подключить к каталогу',
        summary:
          'Как собирать цены конкурентов и маркетплейсов, сопоставлять товары и автоматически обновлять цены и остатки в 1С-Битрикс — без ручного копирования и с защитой от ошибок.',
      },
      en: {
        title: 'A competitor price scraper for Bitrix: how it works and how to connect it to your catalog',
        summary:
          'How to collect competitor and marketplace prices, match products and update prices and stock in 1C-Bitrix automatically — with no manual copying and safeguards against bad data.',
      },
    },
  },
  {
    slug: 'online-store-development-cost',
    published: '2026-12-10',
    icon: 'cart',
    services: ['marketplaces-ecommerce', 'seo-performance'],
    ideas: ['1c-crm-integration', 'inventory-management'],
    text: {
      ru: {
        title: 'Сколько стоит разработать интернет-магазин и от чего зависит цена',
        summary:
          'Из чего складывается стоимость интернет-магазина: каталог, оплата, доставка, личный кабинет, интеграция с 1С и маркетплейсами, SEO. И какие функции можно отложить.',
      },
      en: {
        title: 'How much does an online store cost and what drives the price',
        summary:
          'What the cost of an online store is made of: catalog, payments, delivery, customer accounts, accounting and marketplace integrations, SEO — and which features can wait.',
      },
    },
  },
  {
    slug: 'how-to-write-technical-specification',
    published: '2026-12-10',
    icon: 'layers',
    services: ['web-services', 'automation-parsing'],
    ideas: ['custom-crm', 'client-portal'],
    text: {
      ru: {
        title: 'Как составить техническое задание на разработку сайта или сервиса',
        summary:
          'Что писать в ТЗ, чтобы оценка была точной, а результат совпал с ожиданиями: цели, роли, сценарии, интеграции и критерии приёмки. С готовой структурой.',
      },
      en: {
        title: 'How to write a technical specification for a website or web service',
        summary:
          'What to put in a spec so the estimate is accurate and the result matches expectations: goals, roles, flows, integrations and acceptance criteria — with a ready structure.',
      },
    },
  },
  {
    slug: 'how-to-choose-developer',
    published: '2026-12-10',
    icon: 'code',
    services: ['web-services', 'legacy-migration'],
    ideas: ['ai-assistant', 'business-dashboard'],
    text: {
      ru: {
        title: 'Как выбрать разработчика для проекта: чек-лист перед заказом',
        summary:
          'Фрилансер, студия или свой штат; что спросить на первом созвоне, какие признаки должны насторожить и что обязательно закрепить в договоре.',
      },
      en: {
        title: 'How to choose a developer for your project: a pre-order checklist',
        summary:
          'Freelancer, agency or in-house team; what to ask on the first call, which red flags to watch for and what to lock in the contract.',
      },
    },
  },
  {
    slug: '1c-website-marketplace-integration',
    published: '2026-12-10',
    icon: 'plug',
    services: ['automation-parsing', 'marketplaces-ecommerce'],
    ideas: ['1c-crm-integration', 'marketplace-seller-analytics'],
    text: {
      ru: {
        title: 'Интеграция 1С с сайтом и маркетплейсами: как настроить обмен без ошибок',
        summary:
          'Какие данные синхронизировать, какие бывают способы обмена, почему остатки расходятся и как сделать так, чтобы заказы и цены не терялись между системами.',
      },
      en: {
        title: 'Integrating accounting (1C) with your website and marketplaces without errors',
        summary:
          'Which data to sync, the ways to exchange it, why stock levels drift apart and how to keep orders and prices from getting lost between systems.',
      },
    },
  },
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
