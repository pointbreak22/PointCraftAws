import { Locale } from '../interfaces/locale';
import { ro } from './ro/translations.ro';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WhyUsItem {
  /** Symbol id from public/svg/icons.svg. */
  icon: string;
  title: string;
  text: string;
}

export interface Translations {
  seo: {
    homeTitle: string;
    homeDescription: string;
    /** Topic phrases for the home page keywords, after the brand ones from core/seo/site.ts. */
    homeKeywords: string[];
    organizationDescription: string;
    serviceTitleSuffix: string;
    projectTitleSuffix: string;
  };
  nav: {
    services: string;
    stack: string;
    process: string;
    cases: string;
    faq: string;
    discussProject: string;
    openMenu: string;
    language: string;
    home: string;
    blog: string;
    prices: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  services: {
    heading: string;
    subheading: string;
    more: string;
  };
  stack: {
    heading: string;
    subheading: string;
  };
  /** «Почему мы» block on the home page (components/why-us-section). */
  whyUs: {
    label: string;
    heading: string;
    subheading: string;
    items: WhyUsItem[];
  };
  process: {
    heading: string;
    subheading: string;
    terms: string[];
    pricesLink: string;
  };
  cases: {
    heading: string;
    subheading: string;
    empty: string;
    taskLabel: string;
    solutionLabel: string;
    more: string;
  };
  ideas: {
    heading: string;
    subheading: string;
    badge: string;
    more: string;
    /** Explains how the list is ordered. */
    rankingNote: string;
    demand: string;
    gap: string;
    /** "out of", for the screen-reader text of the 1–5 meters. */
    outOf: string;
    edge: string;
    otherTask: string;
    otherTaskButton: string;
    otherTaskText: string;
    crumb: string;
    features: string;
    audience: string;
    stack: string;
    relatedServices: string;
    otherIdeas: string;
    ctaHeading: string;
    ctaText: string;
    ctaButton: string;
    titleSuffix: string;
  };
  blog: {
    /** <title> and description of the blog index (/blog). */
    indexTitle: string;
    indexDescription: string;
    heading: string;
    subheading: string;
    readMore: string;
    published: string;
    updated: string;
    contents: string;
    faq: string;
    relatedServices: string;
    relatedIdeas: string;
    otherPosts: string;
    ctaHeading: string;
    ctaText: string;
    ctaButton: string;
    titleSuffix: string;
    /** Blog teaser on the home page. */
    homeHeading: string;
    homeSubheading: string;
    allPosts: string;
  };
  faq: {
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  detail: {
    servicesCrumb: string;
    projectsCrumb: string;
    whatsIncluded: string;
    forWhom: string;
    /** Logo wall on service pages (components/integration-logos). */
    integrationsHeading: string;
    integrationsText: string;
    relatedProjects: string;
    otherServices: string;
    task: string;
    solution: string;
    architecture: string;
    stack: string;
    results: string;
    relatedServices: string;
    otherProjects: string;
    viewProject: string;
    screenshots: string;
    ctaHeading: string;
    ctaText: string;
    ctaButton: string;
    loading: string;
    notFoundTitle: string;
    notFoundText: string;
    backHome: string;
  };
  /** The design section (/design, /design/:slug) — separate from the development pages. */
  design: {
    homeTitle: string;
    homeDescription: string;
    homeKeywords: string[];
    titleSuffix: string;
    crumb: string;
    navServices: string;
    navProcess: string;
    navPortfolio: string;
    navFaq: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroPoints: string[];
    servicesHeading: string;
    servicesSubheading: string;
    more: string;
    portfolioHeading: string;
    portfolioSubheading: string;
    portfolioOpen: string;
    portfolioImages: string;
    portfolioBehance: string;
    portfolioAllWorks: string;
    portfolioService: string;
    portfolioClose: string;
    processHeading: string;
    processSubheading: string;
    processSteps: { title: string; description: string }[];
    faqHeading: string;
    faqSubheading: string;
    faq: FaqItem[];
    contactHeading: string;
    contactSubheading: string;
    contactServiceLabel: string;
    contactMessageLabel: string;
    /** Prefix of the service name sent with a request, so design requests stand out in the inbox. */
    requestPrefix: string;
    whatsIncluded: string;
    deliverables: string;
    forWhom: string;
    otherServices: string;
    ctaHeading: string;
    ctaText: string;
    ctaButton: string;
    footerTagline: string;
  };
  /** Cross-link between the development and design sections (footer of every page). */
  sectionSwitch: {
    toDesignTitle: string;
    toDesignText: string;
    toDesignButton: string;
    toDevTitle: string;
    toDevText: string;
    toDevButton: string;
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    successMessage: string;
    sendError: string;
    nameLabel: string;
    nameError: string;
    contactLabel: string;
    /** Dropdown "how to reach you" — keys are the ContactMethod ids in contact-section.ts. */
    contactMethodLabel: string;
    contactMethods: Record<'whatsapp' | 'telegram' | 'viber' | 'phone' | 'email', string>;
    contactPlaceholders: Record<'whatsapp' | 'telegram' | 'viber' | 'phone' | 'email', string>;
    contactError: string;
    projectTypeLabel: string;
    projectTypePlaceholder: string;
    messageLabel: string;
    messageError: string;
    submit: string;
    submitting: string;
  };
  footer: {
    tagline: string;
  };
  quickContact: {
    open: string;
    close: string;
    call: string;
    direct: string;
  };
}

const en: Translations = {
  seo: {
    homeTitle: 'Custom website, web service & app development in Moldova (Chișinău, Tiraspol) and worldwide — POINTBREAK VexForge Lab',
    homeDescription:
      'Custom development for clients in Chișinău, Tiraspol, across Moldova and remotely worldwide: websites, web services, SaaS, marketplaces, mobile and desktop apps, CRM and 1C, AI bots.',
    homeKeywords: [
      'custom software development', 'web development studio', 'web service development', 'marketplace development',
      'mobile app development', 'desktop app development', 'CRM integration', '1C integration', 'AI chatbot development',
      'Telegram bot development', '.NET', 'Angular', 'React', 'NestJS',
    ],
    organizationDescription:
      'Development studio in Moldova (Chișinău, Tiraspol) working remotely worldwide: web services, SaaS, marketplaces, real-time, mobile and desktop apps, integrations and AI automation.',
    serviceTitleSuffix: 'PointBreak VexForge',
    projectTitleSuffix: 'PointBreak VexForge case study',
  },
  nav: {
    services: 'Services',
    stack: 'Stack',
    process: 'Process',
    cases: 'Projects',
    faq: 'FAQ',
    discussProject: 'Discuss your project',
    openMenu: 'Open menu',
    language: 'Language',
    home: 'Home',
    blog: 'Blog',
    prices: 'Prices',
  },
  theme: {
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
  },
  hero: {
    badge: 'POINTBREAK VexForge Lab · development studio',
    title: 'Web services, marketplaces and desktop apps built around how your business works',
    subtitle:
      'We have built SSR catalogs, SaaS dashboards, a messenger with video calls and plugin-based desktop software. ' +
      'Every project gets tests, SEO setup and code that is easy to keep developing.',
    ctaPrimary: 'Get a project estimate',
    ctaSecondary: 'See projects',
  },
  services: {
    heading: 'What we can help with',
    subheading: 'Start from the business goal and we will pick the technology.',
    more: 'Learn more',
  },
  stack: {
    heading: 'A stack chosen for reliability, speed, and SEO',
    subheading: 'Each group says what it gives your project.',
  },
  whyUs: {
    label: 'Why us',
    heading: 'Why clients choose us',
    subheading: 'What you get besides the code itself.',
    items: [
      { icon: 'check', title: 'Price and stages known upfront', text: 'After a free estimate we fix the price and scope of each stage. You pay in stages, with no surprises at the end.' },
      { icon: 'lock', title: 'The code and the site are yours', text: 'We hand over the repository, server access and documentation. Your team or any other contractor can carry on.' },
      { icon: 'package', title: 'No mandatory subscription', text: 'The site keeps working without monthly payments to us. You pay only for hosting, and support only if you need it.' },
      { icon: 'message', title: 'Straight to the developer', text: 'No managers and no agency markup: you talk to the people who write the code, and get a price within a day.' },
      { icon: 'monitor', title: 'Working demos along the way', text: 'We show a working version after every stage, so you can steer the project in time.' },
      { icon: 'wrench', title: '2 weeks of free fixes', text: 'After launch we fix bugs for free, and then stay in touch for updates and new features.' },
    ],
  },
  process: {
    heading: 'From brief to launch',
    subheading: 'Every stage ends with a concrete, checkable result.',
    terms: ['Paid in stages: 30–50% upfront, the rest on delivery', 'A fixed price and scope before work starts', '2 weeks of free fixes after launch'],
    pricesLink: 'See prices',
  },
  cases: {
    heading: 'Projects',
    subheading: 'Systems we designed and built, with the architecture behind them.',
    empty: "We're collecting our first case studies: real project results will show up here soon.",
    taskLabel: 'Task:',
    solutionLabel: 'Solution:',
    more: 'Architecture in detail',
  },
  ideas: {
    heading: 'Projects we can take on at any moment',
    subheading:
      'Ten products businesses ask for most often on freelance marketplaces and forums. ' +
      'We can start any of them right away: pick one or bring your own.',
    badge: 'Ready to start',
    more: 'What’s inside',
    rankingNote: 'Higher on the list means more demand and fewer ready-made alternatives.',
    demand: 'Demand',
    gap: 'Few alternatives',
    outOf: 'out of',
    edge: 'Why build it custom',
    otherTask: 'Your task is not on the list?',
    otherTaskButton: 'Describe it',
    otherTaskText: 'We’ll shape a solution around your process and name the price before we start.',
    crumb: 'Ready-to-start projects',
    features: 'What the product does',
    audience: 'Who orders it',
    stack: 'Typical stack',
    relatedServices: 'Related services',
    otherIdeas: 'Other projects we can start right away',
    ctaHeading: 'Want this for your business?',
    ctaText: 'Tell us about your task and we’ll suggest the scope of a first working version and an estimate.',
    ctaButton: 'Discuss the project',
    titleSuffix: 'POINTBREAK VexForge',
  },
  blog: {
    indexTitle: 'Blog about custom development: costs, MVPs, CRMs, bots | POINTBREAK VexForge',
    indexDescription:
      'Practical articles for businesses that plan a website, bot, CRM or MVP: what drives the cost, how to choose, how to avoid overpaying.',
    heading: 'Blog',
    subheading: 'Straight answers to what clients ask before ordering development: cost, approach, ready-made or custom.',
    readMore: 'Read the article',
    published: 'Published',
    updated: 'Updated',
    contents: 'Contents',
    faq: 'Questions and answers',
    relatedServices: 'Related services',
    relatedIdeas: 'Ready-to-start projects',
    otherPosts: 'Other articles',
    ctaHeading: 'Need a project like this?',
    ctaText: 'Tell us about your task and we will suggest the scope of the first version and a cost estimate.',
    ctaButton: 'Get in touch',
    titleSuffix: 'POINTBREAK VexForge blog',
    homeHeading: 'Useful reading before you order',
    homeSubheading: 'The questions clients ask most: what drives the cost, how to write a spec, how to choose a developer.',
    allPosts: 'All articles',
  },
  faq: {
    heading: 'Frequently asked questions',
    subheading: 'Short answers to what clients usually ask before we start.',
    items: [
      {
        question: 'How much does it cost to build a web service?',
        answer:
          'It depends on the scope: the number of user roles, integrations, and screens. We give a free estimate ' +
          'after a short call, with a list of features and a fixed price per stage.',
      },
      {
        question: 'How long does development take?',
        answer:
          'It depends on the requirements. A compact MVP with a clear scope can be launched very quickly, sometimes ' +
          'in just a few days. Larger systems (marketplaces, messengers, desktop software) are built in iterations ' +
          'with working demos along the way. We give exact timelines after reviewing your brief, together with the estimate.',
      },
      {
        question: 'Who owns the source code?',
        answer:
          'You do. We hand over the repository, deployment access, and documentation, so your own team or another ' +
          'contractor can continue the project without a rewrite.',
      },
      {
        question: 'Can you take over or migrate an existing project?',
        answer:
          'Yes. We start with a code audit, then refactor or port the project, for example from PHP/Laravel to ' +
          '.NET and Angular, preserving all users and data.',
      },
      {
        question: 'Will the site be visible in Google and Yandex?',
        answer:
          'Public pages are rendered on the server, have their own URLs in every language, a sitemap, and ' +
          'structured data. We also set up Google Search Console and Yandex Webmaster.',
      },
      {
        question: 'Do you build desktop apps for macOS and Linux?',
        answer:
          'Yes. With Avalonia, Electron, or Tauri one codebase runs on Windows, macOS, and Linux. When deep ' +
          'Windows integration matters we build a native WPF or WinForms app.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'We stay in touch: we fix bugs, monitor errors (alerts come to Telegram), update dependencies, and ' +
          'develop new features on request.',
      },
    ],
  },
  detail: {
    servicesCrumb: 'Services',
    projectsCrumb: 'Projects',
    whatsIncluded: 'What’s included',
    forWhom: 'Who it’s for',
    integrationsHeading: 'Integrations and services',
    integrationsText: 'What we connect projects in this area to: data flows between systems on its own.',
    relatedProjects: 'Projects in this area',
    otherServices: 'Other services',
    task: 'Task',
    solution: 'Solution',
    architecture: 'Architecture',
    stack: 'Stack',
    results: 'In numbers',
    relatedServices: 'Related services',
    otherProjects: 'Other projects',
    viewProject: 'Visit the website',
    screenshots: 'Screenshots',
    ctaHeading: 'Need something similar?',
    ctaText: 'Tell us about your task and we’ll reply with a scope and cost estimate.',
    ctaButton: 'Discuss your project',
    loading: 'Loading…',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page doesn’t exist or has moved.',
    backHome: 'Back to home',
  },
  design: {
    homeTitle: 'Design services: graphic design, web, UI/UX, logo & branding',
    homeDescription: 'Graphic design and print, web and UI/UX design, logos and brand identity, marketplace product cards, social media, presentations and packaging. Figma mockups ready for development.',
    homeKeywords: ['design services', 'graphic design', 'web design', 'UI/UX design', 'logo design', 'brand identity', 'marketplace infographics', 'presentation design', 'packaging design', 'freelance designer'],
    titleSuffix: 'Design — POINTBREAK VexForge Lab',
    crumb: 'Design',
    navServices: 'Services',
    navProcess: 'Process',
    navPortfolio: 'Work',
    navFaq: 'FAQ',
    heroBadge: 'Design studio · taking new projects',
    heroTitle: 'Design that helps customers choose you',
    heroSubtitle: 'Graphic design and print, websites and apps, logos and brand identity, marketplace product cards, social media, presentations and packaging, from the first sketch to files ready for development or print.',
    heroCtaPrimary: 'Order design',
    heroCtaSecondary: 'See services',
    heroPoints: ['Figma source files', 'Responsive layouts', 'Revisions included', 'Print- and dev-ready files'],
    servicesHeading: 'Design services',
    servicesSubheading: 'Pick what you need, or describe the task and we will suggest the right format.',
    more: 'Learn more',
    portfolioHeading: 'Our work',
    portfolioSubheading: 'Brand identity, packaging, banners, emblems, patterns and lettering: selected projects by our designer.',
    portfolioOpen: 'View work',
    portfolioImages: 'images',
    portfolioBehance: 'On Behance',
    portfolioAllWorks: 'Full portfolio on Behance',
    portfolioService: 'Related service',
    portfolioClose: 'Close',
    processHeading: 'How we work',
    processSubheading: 'Clear stages, so you always know what happens next.',
    processSteps: [
      { title: 'Brief', description: 'We discuss the task, audience, competitors and references you like.' },
      { title: 'Concepts', description: 'Prototype or several design directions to choose from.' },
      { title: 'Design', description: 'The chosen direction is worked out in detail, with revisions along the way.' },
      { title: 'Handoff', description: 'Source files, exports, guidelines: everything needed for development or print.' },
    ],
    faqHeading: 'Design FAQ',
    faqSubheading: 'Answers to what people usually ask before ordering design.',
    faq: [
      { question: 'How long does a design project take?', answer: 'It depends on the scope and the number of revisions. A single banner or product card can be quick, a full brand identity or app design takes longer: we give a realistic estimate after the brief.' },
      { question: 'How many revisions are included?', answer: 'Revisions are part of the work: we agree on the number of rounds in advance, and small edits within the agreed direction are always included.' },
      { question: 'What files will I get?', answer: 'Figma (or other) source files plus exports in the formats you need: SVG, PNG, PDF, print-ready files with bleed, and editable templates where it makes sense.' },
      { question: 'Can you also build the website or app?', answer: 'Yes. Development is a separate section of this site: the design can go straight into development without losing anything in translation.' },
      { question: 'How much does design cost?', answer: 'The price depends on the brief: the number of pages, screens or items and the level of detail. Describe the task in the form below and we will reply with an estimate.' },
    ],
    contactHeading: 'Let’s discuss your design',
    contactSubheading: 'Tell us what you need and we will reply with an estimate and suggestions.',
    contactServiceLabel: 'Design service',
    contactMessageLabel: 'What should be designed',
    requestPrefix: 'Design',
    whatsIncluded: 'What’s included',
    deliverables: 'What you get',
    forWhom: 'Who it’s for',
    otherServices: 'Other design services',
    ctaHeading: 'Need this design?',
    ctaText: 'Describe the task and we will reply with an estimate and suggestions.',
    ctaButton: 'Order design',
    footerTagline: 'POINTBREAK VexForge Lab. Web, UI/UX, brand and graphic design.',
  },
  sectionSwitch: {
    toDesignTitle: 'Need design?',
    toDesignText: 'Websites, UI/UX, logos, marketplace cards, social media and more, in a separate design section.',
    toDesignButton: 'Go to design services',
    toDevTitle: 'Need IT development?',
    toDevText: 'Web services, SaaS, marketplaces, real-time, desktop and mobile apps, in the IT development section.',
    toDevButton: 'Go to IT development services',
  },
  contact: {
    badge: 'Contact',
    heading: "Let's discuss your project",
    subheading: "Tell us what you need and we'll reply and suggest the best way to start.",
    successMessage: "Request sent. We'll get back to you shortly.",
    sendError: "Couldn't send the request. Please try again in a few minutes or message us directly via the buttons above.",
    nameLabel: 'Name',
    nameError: 'Please enter your name',
    contactLabel: 'Your contact',
    contactMethodLabel: 'How to reach you',
    contactMethods: { whatsapp: 'WhatsApp', telegram: 'Telegram', viber: 'Viber', phone: 'Phone call', email: 'Email' },
    contactPlaceholders: {
      whatsapp: 'Phone number or @username',
      telegram: '@username or phone number',
      viber: 'Phone number or username',
      phone: '',
      email: 'name@mail.com',
    },
    contactError: 'Please enter where we can reach you',
    projectTypeLabel: 'Project type',
    projectTypePlaceholder: 'Need advice first',
    messageLabel: 'What do you need built',
    messageError: 'Describe the task, even in a couple of sentences',
    submit: 'Send request',
    submitting: 'Sending…',
  },
  footer: {
    tagline: 'POINTBREAK VexForge Lab. Web services, mobile and desktop apps, integrations.',
  },
  quickContact: {
    open: 'Contact us directly',
    close: 'Close contacts',
    call: 'Call',
    direct: 'Or message us directly:',
  },
};

const ru: Translations = {
  seo: {
    homeTitle: 'Разработка сайтов, веб-сервисов и приложений на заказ в Кишинёве, Тирасполе и удалённо — POINTBREAK VexForge Lab',
    homeDescription:
      'Создание сайтов и приложений на заказ в Кишинёве, Тирасполе, по всей Молдове и удалённо по всему миру: веб-сервисы, SaaS, маркетплейсы, мобильные и десктоп-приложения, 1С, CRM, ИИ-боты.',
    homeKeywords: [
      'разработка на заказ', 'студия разработки', 'разработка веб-сервисов', 'разработка сайта на заказ',
      'разработка маркетплейса', 'разработка мобильных приложений', 'разработка десктоп-приложений', 'интеграция с 1С',
      'интеграция с CRM', 'разработка чат-бота', 'Telegram-бот на заказ', '.NET', 'Angular', 'React', 'NestJS',
    ],
    organizationDescription:
      'Студия разработки в Молдове (Кишинёв, Тирасполь), работаем удалённо по всему миру: веб-сервисы, SaaS, маркетплейсы, real-time, мобильные и десктоп-приложения, интеграции и ИИ-автоматизация.',
    serviceTitleSuffix: 'PointBreak VexForge',
    projectTitleSuffix: 'кейс PointBreak VexForge',
  },
  nav: {
    services: 'Услуги',
    stack: 'Стек',
    process: 'Процесс',
    cases: 'Проекты',
    faq: 'Вопросы',
    discussProject: 'Обсудить проект',
    openMenu: 'Открыть меню',
    language: 'Язык',
    home: 'Главная',
    blog: 'Блог',
    prices: 'Цены',
  },
  theme: {
    switchToLight: 'Включить светлую тему',
    switchToDark: 'Включить тёмную тему',
  },
  hero: {
    badge: 'POINTBREAK VexForge Lab · студия разработки',
    title: 'Веб-сервисы, маркетплейсы и десктоп-приложения под ваши задачи',
    subtitle:
      'Мы делали SSR-каталоги, SaaS-кабинеты, мессенджер с видеозвонками и десктоп-программу на плагинах. ' +
      'В каждом проекте пишем тесты, настраиваем SEO и держим код в порядке, чтобы его было легко развивать.',
    ctaPrimary: 'Рассчитать стоимость проекта',
    ctaSecondary: 'Смотреть проекты',
  },
  services: {
    heading: 'Чем можем помочь',
    subheading: 'Начните с задачи бизнеса, технологии подберём сами.',
    more: 'Подробнее',
  },
  stack: {
    heading: 'Стек, который выбирают ради надёжности, скорости и SEO',
    subheading: 'У каждой группы написано, что она даёт вашему проекту.',
  },
  whyUs: {
    label: 'Почему мы',
    heading: 'Почему с нами удобно работать',
    subheading: 'Что вы получаете, кроме самого кода.',
    items: [
      { icon: 'check', title: 'Цена и этапы известны до старта', text: 'После бесплатной оценки фиксируем цену и состав каждого этапа. Оплата по этапам, без сюрпризов в конце.' },
      { icon: 'lock', title: 'Код и сайт принадлежат вам', text: 'Передаём репозиторий, доступы к серверу и документацию. Продолжить проект сможет ваша команда или любой подрядчик.' },
      { icon: 'package', title: 'Без обязательной абонентки', text: 'Сайт работает без ежемесячной платы нам. Вы платите только за хостинг, а поддержку берёте, если она нужна.' },
      { icon: 'message', title: 'Напрямую с разработчиком', text: 'Без менеджеров и наценок агентства: вы общаетесь с теми, кто пишет код, и получаете цену в течение дня.' },
      { icon: 'monitor', title: 'Рабочие демо по ходу работы', text: 'Показываем рабочую версию после каждого этапа, чтобы вовремя поправить курс.' },
      { icon: 'wrench', title: '2 недели бесплатных правок', text: 'После запуска бесплатно исправляем ошибки, а дальше остаёмся на связи для обновлений и новых функций.' },
    ],
  },
  process: {
    heading: 'От задачи до запуска',
    subheading: 'Каждый этап заканчивается понятным результатом, который можно проверить.',
    terms: ['Оплата по этапам: 30–50% предоплата, остаток после сдачи', 'Цена и состав этапов фиксируются до начала работы', '2 недели бесплатных правок после запуска'],
    pricesLink: 'Смотреть цены',
  },
  cases: {
    heading: 'Проекты',
    subheading: 'Системы, которые мы спроектировали и построили, и как они устроены внутри.',
    empty: 'Мы собираем первые кейсы — совсем скоро здесь появятся реальные результаты проектов.',
    taskLabel: 'Задача:',
    solutionLabel: 'Решение:',
    more: 'Архитектура подробно',
  },
  ideas: {
    heading: 'Проекты, за которые можем взяться в любой момент',
    subheading:
      'Десять продуктов, которые бизнес чаще всего заказывает на фриланс-биржах и обсуждает на форумах. ' +
      'Любой из них можем начать сразу: выберите идею или предложите свою.',
    badge: 'Готовы начать',
    more: 'Что входит',
    rankingNote: 'Чем выше в списке, тем больше спрос и меньше готовых аналогов.',
    demand: 'Спрос',
    gap: 'Мало аналогов',
    outOf: 'из',
    edge: 'Почему на заказ',
    otherTask: 'Вашей задачи нет в списке?',
    otherTaskButton: 'Опишите её',
    otherTaskText: 'Соберём решение под ваш процесс и назовём цену до старта.',
    crumb: 'Готовые к старту проекты',
    features: 'Что умеет продукт',
    audience: 'Кому подходит',
    stack: 'Типичный стек',
    relatedServices: 'Связанные услуги',
    otherIdeas: 'Другие проекты, за которые можем взяться сразу',
    ctaHeading: 'Нужно такое для вашего бизнеса?',
    ctaText: 'Расскажите о задаче — предложим объём первой рабочей версии и оценку стоимости.',
    ctaButton: 'Обсудить проект',
    titleSuffix: 'POINTBREAK VexForge',
  },
  blog: {
    indexTitle: 'Блог о разработке на заказ: стоимость, MVP, CRM, боты | POINTBREAK VexForge',
    indexDescription:
      'Практические статьи для бизнеса, который планирует сайт, бота, CRM или MVP: из чего складывается цена, как выбрать и не переплатить.',
    heading: 'Блог',
    subheading: 'Прямые ответы на то, что спрашивают перед заказом разработки: стоимость, подход, готовое решение или на заказ.',
    readMore: 'Читать статью',
    published: 'Опубликовано',
    updated: 'Обновлено',
    contents: 'Содержание',
    faq: 'Вопросы и ответы',
    relatedServices: 'Связанные услуги',
    relatedIdeas: 'Готовые к старту проекты',
    otherPosts: 'Другие статьи',
    ctaHeading: 'Нужен такой проект?',
    ctaText: 'Расскажите о задаче — предложим объём первой версии и оценку стоимости.',
    ctaButton: 'Связаться с нами',
    titleSuffix: 'блог POINTBREAK VexForge',
    homeHeading: 'Полезно прочитать перед заказом',
    homeSubheading: 'Ответы на самые частые вопросы: из чего складывается цена, как составить ТЗ и выбрать разработчика.',
    allPosts: 'Все статьи',
  },
  faq: {
    heading: 'Частые вопросы',
    subheading: 'Коротко о том, что обычно спрашивают перед стартом.',
    items: [
      {
        question: 'Сколько стоит разработка веб-сервиса?',
        answer:
          'Зависит от объёма: количества ролей пользователей, интеграций и экранов. Оценку делаем бесплатно ' +
          'после короткого созвона — со списком функций и фиксированной ценой по этапам.',
      },
      {
        question: 'Сколько времени занимает разработка?',
        answer:
          'Зависит от технического задания. Небольшой MVP с понятными задачами можно запустить очень быстро — ' +
          'иногда за считаные дни. Крупные системы — маркетплейсы, мессенджеры, десктоп-программы — делаем ' +
          'итерациями с рабочими демо по ходу работы. Точные сроки называем после разбора ТЗ, вместе с оценкой стоимости.',
      },
      {
        question: 'Кому принадлежит исходный код?',
        answer:
          'Вам. Передаём репозиторий, доступы к серверу и документацию — проект сможет продолжить ваша команда ' +
          'или другой подрядчик без переписывания.',
      },
      {
        question: 'Можно доработать или перенести существующий проект?',
        answer:
          'Да. Начинаем с аудита кода, затем рефакторим или переносим проект — например, с PHP/Laravel на ' +
          '.NET и Angular — с сохранением всех пользователей и данных.',
      },
      {
        question: 'Будет ли сайт виден в Google и Яндексе?',
        answer:
          'Публичные страницы рендерятся на сервере, у каждой есть свой адрес на каждом языке, sitemap и ' +
          'микроразметка. Также настраиваем Google Search Console и Яндекс Вебмастер.',
      },
      {
        question: 'Делаете ли вы десктоп-приложения под macOS и Linux?',
        answer:
          'Да. На Avalonia, Electron или Tauri один код работает на Windows, macOS и Linux. Если нужна глубокая ' +
          'интеграция с Windows — делаем нативное приложение на WPF или WinForms.',
      },
      {
        question: 'Что происходит после запуска?',
        answer:
          'Остаёмся на связи: исправляем ошибки, следим за сбоями (оповещения приходят в Telegram), обновляем ' +
          'зависимости и развиваем новые функции по запросу.',
      },
    ],
  },
  detail: {
    servicesCrumb: 'Услуги',
    projectsCrumb: 'Проекты',
    whatsIncluded: 'Что входит',
    forWhom: 'Для кого',
    integrationsHeading: 'Интеграции и сервисы',
    integrationsText: 'С чем связываем проекты этого направления — данные ходят между системами сами.',
    relatedProjects: 'Проекты по направлению',
    otherServices: 'Другие услуги',
    task: 'Задача',
    solution: 'Решение',
    architecture: 'Архитектура',
    stack: 'Стек',
    results: 'В цифрах',
    relatedServices: 'Связанные услуги',
    otherProjects: 'Другие проекты',
    viewProject: 'Открыть сайт',
    screenshots: 'Скриншоты',
    ctaHeading: 'Нужен похожий проект?',
    ctaText: 'Расскажите о задаче — ответим с оценкой объёма и стоимости.',
    ctaButton: 'Обсудить проект',
    loading: 'Загрузка…',
    notFoundTitle: 'Страница не найдена',
    notFoundText: 'Такой страницы нет или она переехала.',
    backHome: 'На главную',
  },
  design: {
    homeTitle: 'Услуги дизайна: графический дизайн, веб-дизайн, UI/UX, логотип и фирменный стиль',
    homeDescription: 'Графический дизайн и полиграфия, веб- и UI/UX-дизайн, логотип и фирменный стиль, карточки для маркетплейсов, оформление соцсетей, презентации и упаковка. Макеты в Figma, готовые к разработке.',
    homeKeywords: ['услуги дизайна', 'графический дизайн', 'веб-дизайн', 'UI/UX дизайн', 'разработка логотипа', 'фирменный стиль', 'дизайн карточек для маркетплейсов', 'дизайн презентаций', 'дизайн упаковки', 'дизайнер на заказ'],
    titleSuffix: 'Дизайн — POINTBREAK VexForge Lab',
    crumb: 'Дизайн',
    navServices: 'Услуги',
    navProcess: 'Процесс',
    navPortfolio: 'Работы',
    navFaq: 'Вопросы',
    heroBadge: 'Студия дизайна · берём новые проекты',
    heroTitle: 'Дизайн, который помогает клиентам выбрать вас',
    heroSubtitle: 'Графический дизайн и полиграфия, сайты и приложения, логотип и фирменный стиль, карточки для маркетплейсов, соцсети, презентации и упаковка — от первого эскиза до файлов, готовых к разработке или печати.',
    heroCtaPrimary: 'Заказать дизайн',
    heroCtaSecondary: 'Смотреть услуги',
    heroPoints: ['Исходники в Figma', 'Адаптивные макеты', 'Правки включены', 'Файлы для разработки и печати'],
    servicesHeading: 'Услуги дизайна',
    servicesSubheading: 'Выберите, что нужно, — или опишите задачу, и мы подскажем подходящий формат.',
    more: 'Подробнее',
    portfolioHeading: 'Наши работы',
    portfolioSubheading: 'Айдентика, упаковка, баннеры, эмблемы, паттерны и леттеринг — избранные проекты нашего дизайнера.',
    portfolioOpen: 'Смотреть работу',
    portfolioImages: 'изобр.',
    portfolioBehance: 'На Behance',
    portfolioAllWorks: 'Всё портфолио на Behance',
    portfolioService: 'Похожая услуга',
    portfolioClose: 'Закрыть',
    processHeading: 'Как проходит работа',
    processSubheading: 'Понятные этапы — вы всегда знаете, что будет дальше.',
    processSteps: [
      { title: 'Бриф', description: 'Обсуждаем задачу, аудиторию, конкурентов и референсы, которые вам нравятся.' },
      { title: 'Концепции', description: 'Прототип или несколько направлений дизайна на выбор.' },
      { title: 'Дизайн', description: 'Прорабатываем выбранное направление в деталях, правки — по ходу работы.' },
      { title: 'Передача', description: 'Исходники, экспорт, гайдлайны — всё для разработки или печати.' },
    ],
    faqHeading: 'Частые вопросы о дизайне',
    faqSubheading: 'Ответы на то, что обычно спрашивают перед заказом дизайна.',
    faq: [
      { question: 'Сколько времени занимает дизайн?', answer: 'Зависит от объёма и количества правок. Один баннер или карточку товара можно сделать быстро, полный фирменный стиль или дизайн приложения — дольше. Реальную оценку дадим после брифа.' },
      { question: 'Сколько правок входит в работу?', answer: 'Правки — часть работы: количество кругов согласуем заранее, а мелкие доработки в рамках выбранного направления всегда включены.' },
      { question: 'Какие файлы я получу?', answer: 'Исходники в Figma (или другой программе) и экспорт в нужных форматах: SVG, PNG, PDF, файлы для печати с вылетами, редактируемые шаблоны там, где это уместно.' },
      { question: 'Можно потом сделать по дизайну сайт или приложение?', answer: 'Да. Разработка — отдельный раздел этого сайта: дизайн можно сразу передать в разработку без потерь на стыке.' },
      { question: 'Сколько стоит дизайн?', answer: 'Стоимость зависит от ТЗ: количества страниц, экранов или позиций и глубины проработки. Опишите задачу в форме ниже, и мы пришлём оценку.' },
    ],
    contactHeading: 'Обсудим ваш дизайн',
    contactSubheading: 'Расскажите, что нужно, — ответим с оценкой и предложениями.',
    contactServiceLabel: 'Услуга дизайна',
    contactMessageLabel: 'Что нужно задизайнить',
    requestPrefix: 'Дизайн',
    whatsIncluded: 'Что входит',
    deliverables: 'Что вы получите',
    forWhom: 'Для кого',
    otherServices: 'Другие услуги дизайна',
    ctaHeading: 'Нужен такой дизайн?',
    ctaText: 'Опишите задачу — ответим с оценкой и предложениями.',
    ctaButton: 'Заказать дизайн',
    footerTagline: 'POINTBREAK VexForge Lab. Веб-, UI/UX-, бренд- и графический дизайн.',
  },
  sectionSwitch: {
    toDesignTitle: 'Нужен дизайн?',
    toDesignText: 'Сайты, UI/UX, логотипы, карточки для маркетплейсов, соцсети и другое — в отдельном разделе дизайна.',
    toDesignButton: 'Перейти к услугам дизайна',
    toDevTitle: 'Нужна IT-разработка?',
    toDevText: 'Веб-сервисы, SaaS, маркетплейсы, real-time, десктоп и мобильные приложения — в разделе IT-разработки.',
    toDevButton: 'Перейти к услугам IT-разработки',
  },
  contact: {
    badge: 'Контакты',
    heading: 'Обсудим ваш проект',
    subheading: 'Расскажите, что нужно сделать. Ответим и подскажем, с чего лучше начать.',
    successMessage: 'Заявка отправлена. Мы свяжемся с вами в ближайшее время.',
    sendError: 'Не удалось отправить заявку. Попробуйте ещё раз через пару минут или напишите нам напрямую кнопками выше.',
    nameLabel: 'Имя',
    nameError: 'Укажите имя',
    contactLabel: 'Ваш контакт',
    contactMethodLabel: 'Как с вами связаться',
    contactMethods: { whatsapp: 'WhatsApp', telegram: 'Telegram', viber: 'Viber', phone: 'Звонок', email: 'Email' },
    contactPlaceholders: {
      whatsapp: 'Номер телефона или @username',
      telegram: '@username или номер телефона',
      viber: 'Номер телефона или имя пользователя',
      phone: '',
      email: 'name@mail.ru',
    },
    contactError: 'Укажите, куда вам написать',
    projectTypeLabel: 'Тип проекта',
    projectTypePlaceholder: 'Нужна консультация',
    messageLabel: 'Что нужно сделать',
    messageError: 'Опишите задачу — хотя бы в двух словах',
    submit: 'Отправить заявку',
    submitting: 'Отправляем…',
  },
  footer: {
    tagline: 'POINTBREAK VexForge Lab. Веб-сервисы, мобильные и десктоп-приложения, интеграции.',
  },
  quickContact: {
    open: 'Связаться напрямую',
    close: 'Закрыть контакты',
    call: 'Позвонить',
    direct: 'Или напишите напрямую:',
  },
};

export const TRANSLATIONS: Record<Locale, Translations> = { en, ru, ro };
