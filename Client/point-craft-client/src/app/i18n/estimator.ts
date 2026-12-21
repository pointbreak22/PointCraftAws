import { Locale } from '../interfaces/locale';

// Project calculator on /prices. Base prices mirror the price list (i18n/prices.ts) — keep them
// in sync. All amounts in USD; the result is shown as a range (base … base × RANGE_FACTOR).

export const RANGE_FACTOR = 1.4;

export interface EstimatorProject {
  id: string;
  from: number;
  /** Typical duration of the base scope, in working weeks. */
  weeks: number;
  /** Add-ons already part of this project type (shown as included, not charged). */
  includes: string[];
  text: Record<Locale, string>;
}

export interface EstimatorAddon {
  id: string;
  price: number;
  weeks: number;
  text: Record<Locale, string>;
}

export interface EstimatorSize {
  id: string;
  factor: number;
  text: Record<Locale, { title: string; hint: string }>;
}

export const ESTIMATOR_PROJECTS: EstimatorProject[] = [
  { id: 'landing', from: 350, weeks: 1, includes: ['seo'], text: { ru: 'Лендинг', en: 'Landing page', ro: 'Landing page' } },
  { id: 'wordpress-tilda', from: 300, weeks: 1, includes: ['admin'], text: { ru: 'Сайт на WordPress или Tilda', en: 'WordPress or Tilda website', ro: 'Site pe WordPress sau Tilda' } },
  { id: 'corporate-site', from: 600, weeks: 2, includes: ['admin', 'seo'], text: { ru: 'Корпоративный сайт', en: 'Corporate website', ro: 'Site de prezentare pentru companie' } },
  { id: 'web-service', from: 1200, weeks: 3, includes: ['admin'], text: { ru: 'Веб-сервис или личный кабинет', en: 'Web service or client portal', ro: 'Serviciu web sau cabinet personal' } },
  { id: 'b2b-portal', from: 2000, weeks: 4, includes: ['admin', 'integration'], text: { ru: 'B2B-портал для оптовиков и дилеров', en: 'B2B portal for wholesale & dealers', ro: 'Portal B2B pentru angro și dealeri' } },
  { id: 'saas', from: 1800, weeks: 4, includes: ['admin', 'payments', 'seo'], text: { ru: 'SaaS с подписками', en: 'SaaS with subscriptions', ro: 'SaaS cu abonamente' } },
  { id: 'store', from: 1500, weeks: 4, includes: ['admin', 'payments', 'seo'], text: { ru: 'Интернет-магазин или маркетплейс', en: 'Online store or marketplace', ro: 'Magazin online sau marketplace' } },
  { id: 'tg-bot', from: 450, weeks: 1, includes: [], text: { ru: 'Telegram-бот', en: 'Telegram bot', ro: 'Bot Telegram' } },
  { id: 'mini-app', from: 950, weeks: 2, includes: ['telegram'], text: { ru: 'Telegram Mini App', en: 'Telegram Mini App', ro: 'Telegram Mini App' } },
  { id: 'mobile-app', from: 1200, weeks: 4, includes: [], text: { ru: 'Мобильное приложение (iOS и Android)', en: 'Mobile app (iOS & Android)', ro: 'Aplicație mobilă (iOS și Android)' } },
  { id: 'parser', from: 300, weeks: 1, includes: ['parser'], text: { ru: 'Парсер цен и данных', en: 'Price & data scraper', ro: 'Parser de prețuri și date' } },
  { id: 'ai', from: 900, weeks: 2, includes: ['ai'], text: { ru: 'ИИ-ассистент по вашим данным', en: 'AI assistant over your data', ro: 'Asistent AI pe datele dumneavoastră' } },
  { id: 'desktop', from: 1100, weeks: 3, includes: [], text: { ru: 'Десктоп-приложение', en: 'Desktop app', ro: 'Aplicație desktop' } },
];

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  { id: 'admin', price: 250, weeks: 0.5, text: { ru: 'Админ-панель', en: 'Admin panel', ro: 'Panou de administrare' } },
  { id: 'payments', price: 250, weeks: 0.5, text: { ru: 'Онлайн-оплата', en: 'Online payments', ro: 'Plăți online' } },
  { id: 'seo', price: 200, weeks: 0.5, text: { ru: 'SEO-оптимизация', en: 'SEO optimisation', ro: 'Optimizare SEO' } },
  { id: 'telegram', price: 200, weeks: 0.5, text: { ru: 'Telegram-бот или уведомления', en: 'Telegram bot or alerts', ro: 'Bot Telegram sau notificări' } },
  { id: 'parser', price: 250, weeks: 0.5, text: { ru: 'Парсер данных', en: 'Data scraper', ro: 'Parser de date' } },
  { id: 'integration', price: 350, weeks: 1, text: { ru: 'Интеграция с 1С, CRM или API', en: '1C, CRM or API integration', ro: 'Integrare cu 1C, CRM sau API' } },
  { id: 'ai', price: 300, weeks: 0.5, text: { ru: 'ИИ по API', en: 'AI via API', ro: 'AI prin API' } },
  { id: 'language', price: 150, weeks: 0.5, text: { ru: 'Второй язык', en: 'Second language', ro: 'A doua limbă' } },
  { id: 'design', price: 300, weeks: 1, text: { ru: 'Дизайн в Figma', en: 'Figma design', ro: 'Design în Figma' } },
];

export const ESTIMATOR_SIZES: EstimatorSize[] = [
  { id: 'small', factor: 1, text: { ru: { title: 'Базовый', hint: 'Главный сценарий, до ~10 экранов' }, en: { title: 'Basic', hint: 'Core flow, up to ~10 screens' }, ro: { title: 'De bază', hint: 'Scenariul principal, până la ~10 ecrane' } } },
  { id: 'medium', factor: 1.5, text: { ru: { title: 'Средний', hint: 'Несколько ролей, 10–25 экранов' }, en: { title: 'Medium', hint: 'Several roles, 10–25 screens' }, ro: { title: 'Mediu', hint: 'Mai multe roluri, 10–25 de ecrane' } } },
  { id: 'large', factor: 2.2, text: { ru: { title: 'Крупный', hint: 'Много ролей и сценариев, 25+ экранов' }, en: { title: 'Large', hint: 'Many roles and flows, 25+ screens' }, ro: { title: 'Mare', hint: 'Multe roluri și scenarii, 25+ ecrane' } } },
];

export const ESTIMATOR_TEXT: Record<
  Locale,
  {
    heading: string;
    subheading: string;
    stepType: string;
    stepAddons: string;
    stepSize: string;
    included: string;
    result: string;
    term: string;
    weeks: (from: number, to: number) => string;
    disclaimer: string;
    send: string;
    messageIntro: string;
    messageAddons: string;
    messageSize: string;
    messageEstimate: string;
  }
> = {
  ru: {
    heading: 'Рассчитать проект',
    subheading: 'Выберите тип проекта и нужные функции — калькулятор покажет примерный бюджет и срок.',
    stepType: '1. Что нужно сделать',
    stepAddons: '2. Дополнительно',
    stepSize: '3. Объём',
    included: 'входит',
    result: 'Примерный бюджет',
    term: 'Срок',
    weeks: (from, to) => (from === to ? `~${from} нед.` : `${from}–${to} нед.`),
    disclaimer: 'Это ориентир, а не оферта: точную цену и сроки фиксирую после брифа.',
    send: 'Отправить на оценку',
    messageIntro: 'Расчёт из калькулятора',
    messageAddons: 'Дополнительно',
    messageSize: 'Объём',
    messageEstimate: 'Ориентир',
  },
  en: {
    heading: 'Estimate your project',
    subheading: 'Pick a project type and the features you need — the calculator shows a rough budget and timeline.',
    stepType: '1. What to build',
    stepAddons: '2. Extras',
    stepSize: '3. Scope',
    included: 'included',
    result: 'Rough budget',
    term: 'Timeline',
    weeks: (from, to) => (from === to ? `~${from} wk` : `${from}–${to} wks`),
    disclaimer: 'A guide, not an offer: the exact price and timeline are fixed after a brief.',
    send: 'Send for a quote',
    messageIntro: 'Calculator estimate',
    messageAddons: 'Extras',
    messageSize: 'Scope',
    messageEstimate: 'Estimate',
  },
  ro: {
    heading: 'Calculează proiectul',
    subheading: 'Alegeți tipul proiectului și funcțiile necesare — calculatorul arată bugetul și termenul aproximativ.',
    stepType: '1. Ce trebuie făcut',
    stepAddons: '2. Suplimentar',
    stepSize: '3. Volum',
    included: 'inclus',
    result: 'Buget aproximativ',
    term: 'Termen',
    weeks: (from, to) => (from === to ? `~${from} săpt.` : `${from}–${to} săpt.`),
    disclaimer: 'Este un reper, nu o ofertă: prețul exact și termenele le fixez după brief.',
    send: 'Trimite pentru estimare',
    messageIntro: 'Calcul din calculator',
    messageAddons: 'Suplimentar',
    messageSize: 'Volum',
    messageEstimate: 'Reper',
  },
};
