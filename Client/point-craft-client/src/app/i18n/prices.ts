import { Locale } from '../interfaces/locale';

// /prices (and /en/prices) — the public price list. Static content, not CMS.
//
// How the numbers were set (Dec 2026): the typical starting price of Moldovan studios and
// freelancers for each item, minus 10%, rounded DOWN to a multiple of 50 (so the discount never
// rounds away). Anchors: landing 50–1000 €, corporate site 150–3000 €, online store usually
// 1200–4500 €, a Moldovan developer hour 25–45 €; the rest is that hourly rate × typical hours.
// Prices are "from", in USD. Update the date in PRICES_UPDATED when you revise them.

export const PRICES_UPDATED = '2026-12-21';
export const PRICE_CURRENCY = 'USD';

export interface PriceItem {
  id: string;
  /** Starting price in USD. */
  from: number;
  /** Shown after the price, e.g. "/ month". Optional. */
  per?: 'month';
  /** Link to the detailed page, without locale prefix. Omit when there is none. */
  href?: string;
  text: Record<Locale, { title: string; includes: string; term: string }>;
}

export interface PriceGroup {
  id: string;
  icon: string;
  text: Record<Locale, { title: string; note: string }>;
  items: PriceItem[];
}

export const PRICE_GROUPS: PriceGroup[] = [
  {
    id: 'sites',
    icon: 'layout',
    text: {
      ru: {
        title: 'Сайты на Tilda и WordPress',
        note: 'Быстрый старт для малого бизнеса: сайт, который вы сами редактируете в визуальном редакторе.',
      },
      en: {
        title: 'Websites on Tilda & WordPress',
        note: 'A quick start for small businesses: a site you edit yourself in a visual editor.',
      },
    },
    items: [
      {
        id: 'landing-cms',
        from: 350,
        text: {
          ru: {
            title: 'Лендинг',
            includes: 'Одна страница под услугу или акцию: структура, адаптив, форма заявки, базовое SEO, подключение аналитики.',
            term: 'от 5 дней',
          },
          en: {
            title: 'Landing page',
            includes: 'One page for a service or campaign: structure, responsive layout, lead form, basic SEO, analytics.',
            term: 'from 5 days',
          },
        },
      },
      {
        id: 'corporate-cms',
        from: 700,
        text: {
          ru: {
            title: 'Сайт компании до 7 страниц',
            includes: 'Главная, услуги, о компании, контакты, блог или портфолио; 2 языка по запросу.',
            term: 'от 2 недель',
          },
          en: {
            title: 'Company website, up to 7 pages',
            includes: 'Home, services, about, contacts, blog or portfolio; two languages on request.',
            term: 'from 2 weeks',
          },
        },
      },
      {
        id: 'store-cms',
        from: 1250,
        text: {
          ru: {
            title: 'Интернет-магазин на WooCommerce или Tilda',
            includes: 'Каталог, корзина, онлайн-оплата и доставка по Молдове, импорт товаров, панель управления.',
            term: 'от 3 недель',
          },
          en: {
            title: 'Online store on WooCommerce or Tilda',
            includes: 'Catalog, cart, online payments and delivery, product import, admin panel.',
            term: 'from 3 weeks',
          },
        },
      },
    ],
  },
  {
    id: 'development',
    icon: 'code',
    text: {
      ru: {
        title: 'Разработка на заказ',
        note: 'Свой код без ограничений конструкторов: .NET, Angular, Python, PostgreSQL.',
      },
      en: {
        title: 'Custom development',
        note: 'Your own code with no builder limits: .NET, Angular, Python, PostgreSQL.',
      },
    },
    items: [
      {
        id: 'web-services',
        from: 3150,
        href: '/services/web-services',
        text: {
          ru: {
            title: 'MVP, веб-сервис, SaaS или личный кабинет',
            includes: 'ТЗ, прототип, бэкенд и фронтенд, роли и авторизация, админка, деплой.',
            term: 'от 4 недель',
          },
          en: {
            title: 'MVP, web service, SaaS or client portal',
            includes: 'Spec, prototype, backend and frontend, roles and auth, admin panel, deployment.',
            term: 'from 4 weeks',
          },
        },
      },
      {
        id: 'marketplaces',
        from: 2700,
        href: '/services/marketplaces-ecommerce',
        text: {
          ru: {
            title: 'Маркетплейс или интернет-магазин на заказ',
            includes: 'SSR для SEO, каталог с фильтрами, оплата, кабинеты продавцов и покупателей, интеграции.',
            term: 'от 4 недель',
          },
          en: {
            title: 'Custom marketplace or online store',
            includes: 'SSR for SEO, filtered catalog, payments, seller and buyer accounts, integrations.',
            term: 'from 4 weeks',
          },
        },
      },
      {
        id: 'realtime',
        from: 1800,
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
        from: 2250,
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
        from: 1500,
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
        href: '/ideas/telegram-mini-app',
        text: {
          ru: {
            title: 'Telegram-бот',
            includes: 'Меню и сценарии, заявки и оплата, уведомления менеджеру, админка; Mini App — отдельно.',
            term: 'от 1 недели',
          },
          en: {
            title: 'Telegram bot',
            includes: 'Menus and flows, orders and payments, manager notifications, admin; Mini App quoted separately.',
            term: 'from 1 week',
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

export const PRICES_TEXT: Record<
  Locale,
  {
    title: string;
    description: string;
    heading: string;
    subheading: string;
    from: string;
    perMonth: string;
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
    title: 'Цены на разработку сайтов, ботов и дизайн — POINTBREAK VexForge Lab',
    description:
      'Стоимость лендинга, сайта на Tilda и WordPress, интернет-магазина, MVP, Telegram-бота, парсера и дизайна. Цены ниже средних по Молдове.',
    heading: 'Цены',
    subheading:
      'Стартовые цены на основные услуги. Они примерно на 10% ниже средних по рынку Молдовы — итоговую сумму и сроки фиксирую после короткого брифа.',
    from: 'от',
    perMonth: '/ мес',
    more: 'Подробнее',
    updated: 'Цены актуальны на',
    notesHeading: 'Как формируется цена',
    notes: [
      'Цена «от» — за базовый объём, описанный в карточке. Дополнительные страницы, языки и интеграции считаются отдельно.',
      'Работаю по этапам: предоплата 30–50%, остаток после сдачи. Можно платить в леях, евро или долларах по курсу.',
      'Домен, хостинг, платные плагины и тариф Tilda оплачиваются отдельно и оформляются на вас.',
      'После запуска — 2 недели бесплатных правок по найденным ошибкам.',
    ],
    ctaHeading: 'Нужна точная оценка?',
    ctaText: 'Опишите задачу — отвечу с ценой и сроками в течение дня.',
    ctaButton: 'Обсудить проект',
  },
  en: {
    title: 'Prices for websites, bots & design — POINTBREAK VexForge Lab',
    description:
      'What a landing page, a Tilda or WordPress site, an online store, an MVP, a Telegram bot, a scraper or a design costs. Below the Moldovan average.',
    heading: 'Prices',
    subheading:
      'Starting prices for the main services, about 10% below the Moldovan market average. The final quote and timeline are fixed after a short brief.',
    from: 'from',
    perMonth: '/ mo',
    more: 'Details',
    updated: 'Prices as of',
    notesHeading: 'How pricing works',
    notes: [
      'A "from" price covers the basic scope shown on the card. Extra pages, languages and integrations are quoted separately.',
      'Work is paid in stages: 30–50% upfront, the rest on delivery. You can pay in MDL, EUR or USD at the current rate.',
      'Domain, hosting, paid plugins and the Tilda plan are paid separately and registered in your name.',
      'After launch, 2 weeks of free fixes for any bugs found.',
    ],
    ctaHeading: 'Need an exact quote?',
    ctaText: 'Describe the task and I’ll reply with a price and timeline within a day.',
    ctaButton: 'Discuss your project',
  },
};
