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
  { id: 'web-service', from: 1200, weeks: 3, includes: ['admin'], text: { ru: 'Веб-сервис или личный кабинет', en: 'Web service or client portal' } },
  { id: 'saas', from: 1800, weeks: 4, includes: ['admin', 'payments', 'seo'], text: { ru: 'SaaS с подписками', en: 'SaaS with subscriptions' } },
  { id: 'store', from: 1500, weeks: 4, includes: ['admin', 'payments', 'seo'], text: { ru: 'Интернет-магазин или маркетплейс', en: 'Online store or marketplace' } },
  { id: 'tg-bot', from: 450, weeks: 1, includes: [], text: { ru: 'Telegram-бот', en: 'Telegram bot' } },
  { id: 'mini-app', from: 1050, weeks: 2, includes: ['telegram'], text: { ru: 'Telegram Mini App', en: 'Telegram Mini App' } },
  { id: 'parser', from: 300, weeks: 1, includes: ['parser'], text: { ru: 'Парсер цен и данных', en: 'Price & data scraper' } },
  { id: 'ai', from: 900, weeks: 2, includes: ['ai'], text: { ru: 'ИИ-ассистент по вашим данным', en: 'AI assistant over your data' } },
  { id: 'desktop', from: 1100, weeks: 3, includes: [], text: { ru: 'Десктоп-приложение', en: 'Desktop app' } },
];

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  { id: 'admin', price: 250, weeks: 0.5, text: { ru: 'Админ-панель', en: 'Admin panel' } },
  { id: 'payments', price: 250, weeks: 0.5, text: { ru: 'Онлайн-оплата', en: 'Online payments' } },
  { id: 'seo', price: 200, weeks: 0.5, text: { ru: 'SEO-оптимизация', en: 'SEO optimisation' } },
  { id: 'telegram', price: 200, weeks: 0.5, text: { ru: 'Telegram-бот или уведомления', en: 'Telegram bot or alerts' } },
  { id: 'parser', price: 250, weeks: 0.5, text: { ru: 'Парсер данных', en: 'Data scraper' } },
  { id: 'integration', price: 350, weeks: 1, text: { ru: 'Интеграция с 1С, CRM или API', en: '1C, CRM or API integration' } },
  { id: 'ai', price: 300, weeks: 0.5, text: { ru: 'ИИ по API', en: 'AI via API' } },
  { id: 'language', price: 150, weeks: 0.5, text: { ru: 'Второй язык', en: 'Second language' } },
  { id: 'design', price: 300, weeks: 1, text: { ru: 'Дизайн в Figma', en: 'Figma design' } },
];

export const ESTIMATOR_SIZES: EstimatorSize[] = [
  { id: 'small', factor: 1, text: { ru: { title: 'Базовый', hint: 'Главный сценарий, до ~10 экранов' }, en: { title: 'Basic', hint: 'Core flow, up to ~10 screens' } } },
  { id: 'medium', factor: 1.5, text: { ru: { title: 'Средний', hint: 'Несколько ролей, 10–25 экранов' }, en: { title: 'Medium', hint: 'Several roles, 10–25 screens' } } },
  { id: 'large', factor: 2.2, text: { ru: { title: 'Крупный', hint: 'Много ролей и сценариев, 25+ экранов' }, en: { title: 'Large', hint: 'Many roles and flows, 25+ screens' } } },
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
};
