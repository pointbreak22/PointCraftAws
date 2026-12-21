import { ContentLocale, Locale, withRomanian } from '../interfaces/locale';
import { PRICE_BADGES_RO, PRICE_GROUPS_RO, PRICE_ITEMS_RO, PRICES_TEXT_RO } from './ro/prices.ro';

// /prices (and /en/prices) — the public price list. Static content, not CMS.
//
// How the numbers were set (Dec 2026): the typical starting price in Moldova for each item, minus
// 10%, rounded DOWN to a multiple of 50 (so the discount never rounds away). Custom development
// is benchmarked against Moldovan freelancers (~25 $/h × typical hours), not studios; design and
// small jobs against studio starting prices. WordPress/Tilda sites are offered since Dec 2026.
// Prices are "from", in USD. Update the date in PRICES_UPDATED when you revise them.

export const PRICES_UPDATED = '2026-12-21';
export const PRICE_CURRENCY = 'USD';

export interface PriceItem {
  id: string;
  /** Starting price in USD. Omit for "on request" items. */
  from?: number;
  /** Shown after the price, e.g. "/ month". Optional. */
  per?: 'month' | 'hour';
  /** Link to the detailed page, without locale prefix. Omit when there is none. */
  href?: string;
  /** Short labels shown as chips under the title, e.g. "turnkey". */
  badges?: Record<Locale, string[]>;
  text: Record<Locale, { title: string; includes: string; term: string }>;
}

export interface PriceGroup {
  id: string;
  icon: string;
  text: Record<Locale, { title: string; note: string }>;
  items: PriceItem[];
}

type BaseItem = Omit<PriceItem, 'badges' | 'text'> & {
  badges?: Record<ContentLocale, string[]>;
  text: Record<ContentLocale, PriceItem['text']['ru']>;
};
type BaseGroup = Omit<PriceGroup, 'text' | 'items'> & { text: Record<ContentLocale, PriceGroup['text']['ru']>; items: BaseItem[] };

const BASE_PRICE_GROUPS: BaseGroup[] = [
  {
    id: 'development',
    icon: 'code',
    text: {
      ru: {
        title: 'Разработка на заказ',
        note: 'Свой код на .NET, Angular, Python и PostgreSQL или быстрый сайт на WordPress и Tilda.',
      },
      en: {
        title: 'Custom development',
        note: 'Custom code on .NET, Angular, Python and PostgreSQL, or a quick site on WordPress or Tilda.',
      },
    },
    items: [
      {
        id: 'wordpress-tilda',
        from: 300,
        badges: { ru: ['WordPress', 'Tilda', 'С админкой'], en: ['WordPress', 'Tilda', 'Admin panel'] },
        text: {
          ru: {
            title: 'Сайт на WordPress или Tilda',
            includes: 'Сайт на готовой платформе со своей темой или вёрсткой: страницы, формы, адаптив, базовое SEO. Тексты, фото и новости вы правите сами в админке, без программиста.',
            term: 'от 1 недели',
          },
          en: {
            title: 'WordPress or Tilda website',
            includes: 'A website on a ready-made platform with a custom theme or layout: pages, forms, mobile-friendly design, basic SEO. You edit texts, photos and news yourself in the admin panel, no developer needed.',
            term: 'from 1 week',
          },
        },
      },
      {
        id: 'landing',
        from: 350,
        badges: { ru: ['Под ключ', 'Адаптив', 'SEO'], en: ['Turnkey', 'Responsive', 'SEO'] },
        text: {
          ru: {
            title: 'Лендинг под ключ',
            includes: 'Одностраничный сайт под продукт или услугу: дизайн, вёрстка, форма заявки с уведомлением в Telegram или на почту, адаптив под телефоны, базовое SEO и запуск на домене.',
            term: 'от 1 недели',
          },
          en: {
            title: 'Turnkey landing page',
            includes: 'A one-page site for a product or service: design, build, a lead form with Telegram or email alerts, mobile-friendly layout, basic SEO and launch on your domain.',
            term: 'from 1 week',
          },
        },
      },
      {
        id: 'redesign',
        from: 400,
        text: {
          ru: {
            title: 'Редизайн сайта',
            includes: 'Новый современный дизайн и вёрстка для вашего сайта: разбираем, что мешает клиентам, переделываем структуру и экраны, адаптируем под телефоны и переносим контент без потери позиций в поиске.',
            term: 'от 2 недель',
          },
          en: {
            title: 'Website redesign',
            includes: 'A fresh, modern design and build for your existing site: we find what gets in customers’ way, rework the structure and screens, make it mobile-friendly and move the content over without losing search rankings.',
            term: 'from 2 weeks',
          },
        },
      },
      {
        id: 'corporate-site',
        from: 600,
        badges: { ru: ['Под ключ', 'С админкой', 'SEO'], en: ['Turnkey', 'Admin panel', 'SEO'] },
        text: {
          ru: {
            title: 'Корпоративный сайт',
            includes: 'Многостраничный сайт компании: услуги, кейсы, блог или новости, формы заявок, несколько языков, админка для текстов и новостей, базовое SEO и деплой на ваш сервер. Без регистрации пользователей и личных кабинетов.',
            term: 'от 2 недель',
          },
          en: {
            title: 'Corporate website',
            includes: 'A multi-page company website: services, case studies, a blog or news, lead forms, several languages, an admin panel for texts and news, basic SEO and deployment to your server. No user sign-up or client accounts.',
            term: 'from 2 weeks',
          },
        },
      },
      {
        id: 'web-services',
        from: 1200,
        href: '/services/web-services',
        badges: { ru: ['Под ключ', 'С админкой', 'Деплой на сервер'], en: ['Turnkey', 'Admin panel', 'Deployed'] },
        text: {
          ru: {
            title: 'Веб-сервис или личный кабинет',
            includes: 'Готовый сервис под ключ: SPA-фронтенд и бэкенд, роли и авторизация, админ-панель для управления данными и пользователями, парсер или бот по задаче, деплой на ваш сервер и передача доступов. Без платёжной системы и SEO.',
            term: 'от 3 недель',
          },
          en: {
            title: 'Web service or client portal',
            includes: 'A turnkey service: SPA frontend and backend, roles and auth, an admin panel to manage data and users, a scraper or bot as needed, deployment to your server and handover of access. No payment system or SEO.',
            term: 'from 3 weeks',
          },
        },
      },
      {
        id: 'b2b-portal',
        from: 2000,
        href: '/services/b2b-portal',
        badges: { ru: ['Интеграция с 1С', 'Свои цены клиентам'], en: ['1C integration', 'Per-client prices'] },
        text: {
          ru: {
            title: 'B2B-портал для оптовиков и дилеров',
            includes: 'Кабинет оптового клиента: индивидуальные цены и скидки, каталог с остатками, заказы и их статусы, счета и акты сверки. Обмен с 1С (товары, цены, остатки, заказы), роли для менеджеров и дилеров, админка.',
            term: 'от 4 недель',
          },
          en: {
            title: 'B2B portal for wholesale & dealers',
            includes: 'A wholesale client account: per-client prices and discounts, a catalog with stock levels, orders and their statuses, invoices and statements. Sync with 1C (products, prices, stock, orders), roles for managers and dealers, admin panel.',
            term: 'from 4 weeks',
          },
        },
      },
      {
        id: 'saas',
        from: 1800,
        href: '/services/web-services',
        badges: { ru: ['Под ключ', 'С админкой', 'Подписки и оплата', 'SEO'], en: ['Turnkey', 'Admin panel', 'Subscriptions & payments', 'SEO'] },
        text: {
          ru: {
            title: 'SaaS с подписками',
            includes: 'Под ключ: всё из веб-сервиса плюс тарифы, оплата подписки, биллинг и лимиты по тарифу, SEO-страницы для привлечения клиентов. В админке — пользователи, тарифы, платежи и статистика.',
            term: 'от 4 недель',
          },
          en: {
            title: 'SaaS with subscriptions',
            includes: 'Turnkey: everything in a web service plus plans, subscription payments, billing and plan limits, SEO pages to attract customers. The admin panel covers users, plans, payments and stats.',
            term: 'from 4 weeks',
          },
        },
      },
      {
        id: 'marketplaces',
        from: 1500,
        href: '/services/marketplaces-ecommerce',
        badges: { ru: ['Под ключ', 'С админкой', 'Платёжная система', 'SEO'], en: ['Turnkey', 'Admin panel', 'Payment system', 'SEO'] },
        text: {
          ru: {
            title: 'Маркетплейс или интернет-магазин на заказ',
            includes: 'Под ключ: каталог с фильтрами, платёжная система, SEO (SSR, мета, sitemap), кабинеты покупателей и продавцов, интеграции. В админке — товары, заказы, клиенты и статусы.',
            term: 'от 4 недель',
          },
          en: {
            title: 'Custom marketplace or online store',
            includes: 'Turnkey: filtered catalog, payment system, SEO (SSR, meta, sitemap), buyer and seller accounts, integrations. The admin panel covers products, orders, customers and statuses.',
            term: 'from 4 weeks',
          },
        },
      },
      {
        id: 'realtime',
        from: 900,
        href: '/services/realtime-apps',
        text: {
          ru: {
            title: 'Чат, уведомления, видеозвонки',
            includes: 'Real-time модуль в ваш продукт или отдельное приложение на SignalR / WebRTC.',
            term: 'от 3 недель',
          },
          en: {
            title: 'Chat, notifications, video calls',
            includes: 'A real-time module for your product or a standalone app on SignalR / WebRTC.',
            term: 'from 3 weeks',
          },
        },
      },
      {
        id: 'desktop',
        from: 1100,
        href: '/services/desktop-apps',
        text: {
          ru: {
            title: 'Десктоп-приложение для Windows, macOS, Linux',
            includes: 'Кроссплатформенное приложение с установщиком и автообновлением.',
            term: 'от 4 недель',
          },
          en: {
            title: 'Desktop app for Windows, macOS, Linux',
            includes: 'A cross-platform app with an installer and auto-updates.',
            term: 'from 4 weeks',
          },
        },
      },
      {
        id: 'legacy',
        from: 650,
        href: '/services/legacy-migration',
        text: {
          ru: {
            title: 'Миграция и рефакторинг legacy',
            includes: 'Аудит кода, план переноса, поэтапная миграция без остановки работы.',
            term: 'от 3 недель',
          },
          en: {
            title: 'Legacy migration & refactoring',
            includes: 'Code audit, migration plan, step-by-step move with no downtime.',
            term: 'from 3 weeks',
          },
        },
      },
    ],
  },
  {
    id: 'automation',
    icon: 'cpu',
    text: {
      ru: {
        title: 'Боты, парсинг и автоматизация',
        note: 'Снимают рутину: собирают данные, отвечают клиентам, связывают ваши сервисы.',
      },
      en: {
        title: 'Bots, scraping & automation',
        note: 'Take routine off your hands: collect data, answer customers, connect your services.',
      },
    },
    items: [
      {
        id: 'tg-bot',
        from: 450,
        href: '/services/telegram-bots',
        text: {
          ru: {
            title: 'Telegram-бот',
            includes: 'Меню и сценарии, заявки и оплата, уведомления менеджеру, админка.',
            term: 'от 1 недели',
          },
          en: {
            title: 'Telegram bot',
            includes: 'Menus and flows, orders and payments, manager notifications, admin.',
            term: 'from 1 week',
          },
        },
      },
      {
        id: 'tg-mini-app',
        from: 950,
        href: '/services/telegram-bots',
        text: {
          ru: {
            title: 'Telegram Mini App',
            includes: 'Веб-приложение внутри Telegram: каталог, корзина, запись или личный кабинет, вход без регистрации, оплата, бот в комплекте.',
            term: 'от 2 недель',
          },
          en: {
            title: 'Telegram Mini App',
            includes: 'A web app inside Telegram: catalog, cart, booking or dashboard, no-signup login, payments, bot included.',
            term: 'from 2 weeks',
          },
        },
      },
      {
        id: 'mobile-app',
        from: 1200,
        badges: { ru: ['iOS и Android', 'Публикация в сторах'], en: ['iOS & Android', 'Store release'] },
        text: {
          ru: {
            title: 'Мобильное приложение (iOS и Android)',
            includes: 'Одно приложение на React Native для iOS и Android: вход и профиль, push-уведомления, связь с вашим API или бэкендом, публикация в Google Play и App Store. Нативная разработка на Kotlin — по запросу.',
            term: 'от 4 недель',
          },
          en: {
            title: 'Mobile app (iOS & Android)',
            includes: 'One React Native app for iOS and Android: sign-in and profile, push notifications, connection to your API or backend, release to Google Play and the App Store. Native Kotlin development on request.',
            term: 'from 4 weeks',
          },
        },
      },
      {
        id: 'parsing',
        from: 300,
        href: '/services/automation-parsing',
        text: {
          ru: {
            title: 'Парсер цен и данных',
            includes: 'Сбор с сайтов и маркетплейсов, выгрузка в Excel / Google Sheets / 1С / Битрикс, расписание.',
            term: 'от 3 дней',
          },
          en: {
            title: 'Price & data scraper',
            includes: 'Collects from sites and marketplaces, exports to Excel / Google Sheets / your CMS, on a schedule.',
            term: 'from 3 days',
          },
        },
      },
    ],
  },
  {
    id: 'ai',
    icon: 'zap',
    text: {
      ru: {
        title: 'Интеграция ИИ',
        note: 'Языковые модели в вашем продукте: облачные (Claude, OpenAI, Gemini) или локальные на вашем сервере.',
      },
      en: {
        title: 'AI integration',
        note: 'Language models in your product: cloud (Claude, OpenAI, Gemini) or local on your own server.',
      },
    },
    items: [
      {
        id: 'ai-api',
        from: 350,
        text: {
          ru: {
            title: 'Подключение ИИ по API',
            includes: 'ИИ в готовый сервис или бот: генерация текстов, ответы на вопросы, разбор заявок, саммари; промпты, лимиты, логирование. Токены оплачиваются отдельно.',
            term: 'от 3 дней',
          },
          en: {
            title: 'AI via API',
            includes: 'AI in your existing service or bot: text generation, Q&A, request triage, summaries; prompts, limits, logging. Tokens billed separately.',
            term: 'from 3 days',
          },
        },
      },
      {
        id: 'ai-local',
        from: 450,
        text: {
          ru: {
            title: 'Локальная модель на вашем сервере',
            includes: 'Развёртывание через Ollama или vLLM, API к модели, подключение к вашему сервису, проверка скорости и качества. Данные не уходят наружу.',
            term: 'от 4 дней',
          },
          en: {
            title: 'Local model on your server',
            includes: 'Deployment with Ollama or vLLM, a model API, hookup to your service, speed and quality checks. Data never leaves your server.',
            term: 'from 4 days',
          },
        },
      },
      {
        id: 'ai-rag',
        from: 900,
        href: '/projects/docmind-rag-assistant',
        text: {
          ru: {
            title: 'ИИ-ассистент по вашим данным',
            includes: 'Отвечает по любым вашим источникам — документы, сайт и база знаний, переписка, записи звонков, сканы, каталоги — со ссылками на источник. Чат в кабинете или Telegram.',
            term: 'от 2 недель',
          },
          en: {
            title: 'AI assistant over your data',
            includes: 'Answers from any of your sources — documents, website and knowledge base, chats, call recordings, scans, catalogs — with source links. Chat in a dashboard or Telegram.',
            term: 'from 2 weeks',
          },
        },
      },
      {
        id: 'ai-agents',
        text: {
          ru: {
            title: 'Мультиагентная ИИ-система',
            includes: 'Несколько ИИ-агентов, которые сами собирают данные (почта, CRM, GPS, банк, документы), работают по расписанию и событиям, находят отклонения, готовят отчёты и уведомления. Единая база, кабинет, журнал действий.',
            term: 'по этапам',
          },
          en: {
            title: 'Multi-agent AI system',
            includes: 'Several AI agents that collect data on their own (email, CRM, GPS, bank, documents), run on schedules and events, flag anomalies, prepare reports and alerts. One database, a dashboard, an action log.',
            term: 'in stages',
          },
        },
      },
    ],
  },
  {
    id: 'ops',
    icon: 'server',
    text: {
      ru: {
        title: 'SEO, DevOps и поддержка',
        note: 'Для уже работающих сайтов и сервисов.',
      },
      en: {
        title: 'SEO, DevOps & support',
        note: 'For sites and services that are already live.',
      },
    },
    items: [
      {
        id: 'seo',
        from: 250,
        href: '/services/seo-performance',
        text: {
          ru: {
            title: 'SEO-аудит и ускорение сайта',
            includes: 'Технический аудит, Core Web Vitals, индексация, список правок по приоритету.',
            term: 'от 3 дней',
          },
          en: {
            title: 'SEO audit & site speed',
            includes: 'Technical audit, Core Web Vitals, indexing, a prioritised fix list.',
            term: 'from 3 days',
          },
        },
      },
      {
        id: 'devops',
        from: 350,
        href: '/services/devops-cloud',
        text: {
          ru: {
            title: 'Деплой, Docker и CI/CD',
            includes: 'Сервер или облако, Docker, автодеплой, HTTPS, бэкапы и мониторинг.',
            term: 'от 3 дней',
          },
          en: {
            title: 'Deployment, Docker & CI/CD',
            includes: 'Server or cloud, Docker, auto-deploy, HTTPS, backups and monitoring.',
            term: 'from 3 days',
          },
        },
      },
      {
        id: 'hourly',
        from: 25,
        per: 'hour',
        text: {
          ru: {
            title: 'Почасовые доработки',
            includes: 'Задачи, которые не подходят под пакеты: правки, новые функции, рефакторинг, консультации, код-ревью. Оценка в часах до начала работы.',
            term: 'от 1 часа',
          },
          en: {
            title: 'Hourly work',
            includes: 'Tasks that don’t fit a package: fixes, new features, refactoring, consulting, code review. Estimated in hours before work starts.',
            term: 'from 1 hour',
          },
        },
      },
      {
        id: 'support',
        from: 350,
        per: 'month',
        href: '/services/support-maintenance',
        text: {
          ru: {
            title: 'Техподдержка и развитие',
            includes: 'До 10 часов в месяц: правки, обновления, мелкие доработки, контроль работы сайта.',
            term: 'ежемесячно',
          },
          en: {
            title: 'Support & ongoing development',
            includes: 'Up to 10 hours a month: fixes, updates, small features, uptime checks.',
            term: 'monthly',
          },
        },
      },
    ],
  },
  {
    id: 'design',
    icon: 'palette',
    text: {
      ru: {
        title: 'Дизайн',
        note: 'Отдельно или вместе с разработкой.',
      },
      en: {
        title: 'Design',
        note: 'On its own or together with development.',
      },
    },
    items: [
      {
        id: 'webdesign',
        from: 300,
        href: '/design/web-design',
        text: {
          ru: { title: 'Дизайн лендинга в Figma', includes: 'Макет десктоп + мобильная версия, UI-кит.', term: 'от 5 дней' },
          en: { title: 'Landing page design in Figma', includes: 'Desktop + mobile layouts, UI kit.', term: 'from 5 days' },
        },
      },
      {
        id: 'uiux',
        from: 800,
        href: '/design/ui-ux-design',
        text: {
          ru: { title: 'UI/UX приложения или сервиса', includes: 'Прототип, ключевые экраны, дизайн-система.', term: 'от 2 недель' },
          en: { title: 'App or service UI/UX', includes: 'Prototype, key screens, design system.', term: 'from 2 weeks' },
        },
      },
      {
        id: 'logo',
        from: 200,
        href: '/design/logo-branding',
        text: {
          ru: { title: 'Логотип', includes: '3 концепции, доработка выбранной, исходники.', term: 'от 5 дней' },
          en: { title: 'Logo', includes: '3 concepts, refinement of the chosen one, source files.', term: 'from 5 days' },
        },
      },
      {
        id: 'brand',
        from: 600,
        href: '/design/logo-branding',
        text: {
          ru: { title: 'Фирменный стиль', includes: 'Логотип, цвета, шрифты, носители, мини-брендбук.', term: 'от 2 недель' },
          en: { title: 'Brand identity', includes: 'Logo, colours, typefaces, applications, mini brand book.', term: 'from 2 weeks' },
        },
      },
      {
        id: 'cards',
        from: 150,
        href: '/design/marketplace-design',
        text: {
          ru: { title: 'Карточки для маркетплейсов', includes: 'Пакет из 10 слайдов: главный кадр и инфографика.', term: 'от 3 дней' },
          en: { title: 'Marketplace product cards', includes: 'A set of 10 slides: hero image and infographics.', term: 'from 3 days' },
        },
      },
      {
        id: 'social',
        from: 100,
        href: '/design/social-media-design',
        text: {
          ru: { title: 'Креативы для соцсетей и рекламы', includes: 'Пакет из 10 макетов в едином стиле.', term: 'от 3 дней' },
          en: { title: 'Social media & ad creatives', includes: 'A set of 10 designs in one style.', term: 'from 3 days' },
        },
      },
      {
        id: 'pres',
        from: 150,
        href: '/design/presentation-design',
        text: {
          ru: { title: 'Презентация', includes: 'До 10 слайдов, PDF и редактируемый файл.', term: 'от 3 дней' },
          en: { title: 'Presentation', includes: 'Up to 10 slides, PDF and an editable file.', term: 'from 3 days' },
        },
      },
      {
        id: 'pack',
        from: 250,
        href: '/design/packaging-design',
        text: {
          ru: { title: 'Упаковка или этикетка', includes: 'Дизайн и подготовка к печати по техтребованиям типографии.', term: 'от 1 недели' },
          en: { title: 'Packaging or label', includes: 'Design and print-ready files to the printer’s specs.', term: 'from 1 week' },
        },
      },
      {
        id: 'graphic',
        from: 50,
        href: '/design/graphic-design',
        text: {
          ru: { title: 'Полиграфия', includes: 'Листовка, визитка, баннер — один макет.', term: 'от 2 дней' },
          en: { title: 'Print design', includes: 'Flyer, business card, banner — one design.', term: 'from 2 days' },
        },
      },
    ],
  },
];

export const PRICE_GROUPS: PriceGroup[] = BASE_PRICE_GROUPS.map((group) => ({
  ...group,
  text: withRomanian(group.text, PRICE_GROUPS_RO[group.id]),
  items: group.items.map((item) => ({
    ...item,
    badges: item.badges && withRomanian(item.badges, PRICE_BADGES_RO[item.id]),
    text: withRomanian(item.text, PRICE_ITEMS_RO[item.id]),
  })),
}));

export const PRICES_TEXT: Record<
  Locale,
  {
    title: string;
    description: string;
    heading: string;
    subheading: string;
    from: string;
    perMonth: string;
    perHour: string;
    onRequest: string;
    currency: string;
    allPrices: string;
    estimateLink: string;
    rateNote: string;
    faqHeading: string;
    faq: { q: string; a: string }[];
    more: string;
    updated: string;
    notesHeading: string;
    notes: string[];
    ctaHeading: string;
    ctaText: string;
    ctaButton: string;
  }
> = {
  ru: {
    title: 'Цены на разработку сайтов, ботов и дизайн в Молдове и удалённо — POINTBREAK VexForge Lab',
    description:
      'Сколько стоит сайт, MVP, веб-сервис, SaaS, интернет-магазин, Telegram-бот, парсер, интеграция ИИ и дизайн. Кишинёв, Тирасполь, вся Молдова и удалённо.',
    heading: 'Цены',
    subheading:
      'Стартовые цены на основные услуги. Итоговую сумму и сроки фиксируем после короткого брифа.',
    from: 'от',
    perMonth: '/ мес',
    perHour: '/ час',
    onRequest: 'Цена по запросу после ТЗ',
    currency: 'Валюта',
    allPrices: 'Все цены',
    estimateLink: 'Рассчитать проект',
    rateNote: 'пересчёт по курсу НБМ, итоговая сумма — в договоре',
    faqHeading: 'Вопросы о цене',
    faq: [
      {
        q: 'Почему цена указана «от»?',
        a: 'Это стоимость базового объёма из карточки. Точная сумма зависит от числа экранов, ролей, интеграций и сроков — её мы называем после брифа и фиксируем до начала работы.',
      },
      {
        q: 'Можно сделать дешевле?',
        a: 'Да, если урезать первую версию: запустить MVP с главными функциями, а остальное добавить позже. Скидку ради скидки не даю — экономия идёт за счёт объёма, а не качества.',
      },
      {
        q: 'Изменится ли цена в процессе?',
        a: 'Нет, если не меняется задача. Новые функции, которых не было в ТЗ, оцениваю отдельно и начинаю только после вашего согласия.',
      },
      {
        q: 'Как оплатить, если я не в Молдове?',
        a: 'Договоримся об удобном способе: банковский перевод в евро или долларах, карта или платёжный сервис.',
      },
      {
        q: 'Почему у вас дешевле, чем в студиях?',
        a: 'Нет офиса, менеджеров и наценок агентства: вы общаетесь напрямую с разработчиком, который пишет код.',
      },
      {
        q: 'Что входит в поддержку после запуска?',
        a: '2 недели бесплатно исправляю найденные ошибки. Дальше — пакет поддержки от $350 в месяц или почасовые доработки от $25 в час.',
      },
    ],
    more: 'Подробнее',
    updated: 'Цены актуальны на',
    notesHeading: 'Как формируется цена',
    notes: [
      'Цена «от» — за базовый объём, описанный в карточке. Дополнительные страницы, языки и интеграции считаются отдельно.',
      'Работаю по этапам: предоплата 30–50%, остаток после сдачи. Можно платить в леях, евро или долларах по курсу.',
      'Домен, хостинг и платные сервисы оплачиваются отдельно и оформляются на вас.',
      'После запуска — 2 недели бесплатных правок по найденным ошибкам.',
    ],
    ctaHeading: 'Нужна точная оценка?',
    ctaText: 'Опишите задачу — отвечу с ценой и сроками в течение дня.',
    ctaButton: 'Обсудить проект',
  },
  en: {
    title: 'Website, bot & design prices in Moldova and worldwide — POINTBREAK VexForge Lab',
    description:
      'What a website, MVP, web service, SaaS, online store, Telegram bot, scraper, AI integration or design costs. Chișinău, Tiraspol, Moldova and remote.',
    heading: 'Prices',
    subheading:
      'Starting prices for the main services. The final quote and timeline are fixed after a short brief.',
    from: 'from',
    perMonth: '/ mo',
    perHour: '/ hr',
    onRequest: 'Quoted after a spec',
    currency: 'Currency',
    allPrices: 'All prices',
    estimateLink: 'Estimate your project',
    rateNote: 'converted at the National Bank of Moldova rate; the contract amount is final',
    faqHeading: 'Pricing questions',
    faq: [
      {
        q: 'Why are prices shown as “from”?',
        a: 'That is the price of the basic scope on the card. The exact amount depends on screens, roles, integrations and deadlines — I quote it after a brief and fix it before work starts.',
      },
      {
        q: 'Can it be cheaper?',
        a: 'Yes, by trimming the first version: launch an MVP with the core features and add the rest later. Savings come from scope, not quality.',
      },
      {
        q: 'Can the price change during the project?',
        a: 'Not unless the task changes. Features that weren’t in the spec are estimated separately and started only after you agree.',
      },
      {
        q: 'How do I pay from outside Moldova?',
        a: 'We agree on whatever suits you: bank transfer in EUR or USD, card or a payment service.',
      },
      {
        q: 'Why is it cheaper than a studio?',
        a: 'No office, account managers or agency markup: you talk directly to the developer who writes the code.',
      },
      {
        q: 'What support do I get after launch?',
        a: '2 weeks of free bug fixes. After that, a support plan from $350 a month or hourly work from $25 an hour.',
      },
    ],
    more: 'Details',
    updated: 'Prices as of',
    notesHeading: 'How pricing works',
    notes: [
      'A "from" price covers the basic scope shown on the card. Extra pages, languages and integrations are quoted separately.',
      'Work is paid in stages: 30–50% upfront, the rest on delivery. You can pay in MDL, EUR or USD at the current rate.',
      'Domain, hosting and paid services are paid separately and registered in your name.',
      'After launch, 2 weeks of free fixes for any bugs found.',
    ],
    ctaHeading: 'Need an exact quote?',
    ctaText: 'Describe the task and I’ll reply with a price and timeline within a day.',
    ctaButton: 'Discuss your project',
  },
  ro: PRICES_TEXT_RO,
};

/** Lowest "from" price among price-list items that link to this service page, if any. */
export function startingPriceForService(slug: string): number | null {
  const prices = PRICE_GROUPS.flatMap((group) => group.items)
    .filter((item) => item.href === `/services/${slug}` && item.from !== undefined && item.per === undefined)
    .map((item) => item.from as number);
  return prices.length ? Math.min(...prices) : null;
}
