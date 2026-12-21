import { ContentLocale } from '../interfaces/locale';

/**
 * Covers and screenshots of the case studies, keyed by case study slug. The pictures are the same
 * project cards we made for the portfolios on other platforms (Upwork, Contra, LinkedIn), converted
 * to WebP and served from public/img/projects/<slug>/ (not under /projects, which is a page route): cover.webp (960×720) and 1.webp, 2.webp, … .
 * A case study without an entry here simply shows no picture.
 */
export interface CaseShot {
  width: number;
  height: number;
  caption: Record<ContentLocale, string>;
}

export interface CaseMedia {
  /** What the cover shows, for alt text. */
  coverAlt: Record<ContentLocale, string>;
  shots: CaseShot[];
}

export const CASE_COVER_SIZE = { width: 960, height: 720 } as const;

const wide = (ru: string, en: string): CaseShot => ({ width: 1440, height: 900, caption: { ru, en } });
const square = (ru: string, en: string): CaseShot => ({ width: 1440, height: 1080, caption: { ru, en } });

export const CASE_MEDIA: Record<string, CaseMedia> = {
  'realtime-messenger': {
    coverAlt: { ru: 'Мессенджер PBMessenger: групповой чат', en: 'PBMessenger: a group chat' },
    shots: [
      square('Реакции на сообщения', 'Message reactions'),
      square('Глобальный поиск по сообщениям', 'Global message search'),
      square('Выбор эмодзи', 'Emoji picker'),
      square('Модерация: удалённые сообщения', 'Moderation: removed messages'),
      square('Админ-панель: пользователи, блокировки, нарушения', 'Admin panel: users, bans, violations'),
    ],
  },
  'seo-link-marketplace': {
    coverAlt: { ru: 'Биржа ссылок PointbreakLinks: каталог площадок', en: 'PointbreakLinks marketplace: site catalog' },
    shots: [
      wide('Главная страница биржи', 'Marketplace landing page'),
      wide('Каталог площадок для покупки ссылок', 'Catalog of sites to buy links on'),
      wide('Кабинет продавца', 'Seller dashboard'),
      wide('Кошелёк: пополнение и вывод средств', 'Wallet: top-up and withdrawal'),
      wide('База знаний', 'Knowledge base'),
    ],
  },
  'msys-music-workstation': {
    coverAlt: { ru: 'Msys: модульный синтезатор и пианино', en: 'Msys: modular synth and piano' },
    shots: [
      square('Студия: проект и таймлайн', 'Studio: project and timeline'),
      square('Модульный синтезатор', 'Modular synth'),
      square('Плагин «Пианино»', 'Piano plugin'),
      square('Плагин «Гитара»', 'Guitar plugin'),
      square('Плагин «Драм-пэд»', 'Drum pad plugin'),
      square('Плагин «Лаунчпад»', 'Launchpad plugin'),
      square('Микшер и экспорт', 'Mixer and export'),
    ],
  },
  'wholesale-ecommerce-store': {
    coverAlt: { ru: 'Оптовый магазин VDOMPMR: главная', en: 'VDOMPMR wholesale store: home page' },
    shots: [
      wide('Главная витрины', 'Storefront home page'),
      wide('Каталог с фильтрами', 'Catalog with filters'),
      wide('Карточка товара', 'Product page'),
      wide('Корзина', 'Cart'),
      wide('Оформление заказа', 'Checkout'),
    ],
  },
  'browser-automation-platform': {
    coverAlt: { ru: 'WebParser: панель управления задачами', en: 'WebParser: task control panel' },
    shots: [
      wide('Дашборд: воркеры, очередь задач, активность', 'Dashboard: workers, task queue, activity'),
      wide('Генерация текстов через ИИ', 'AI text generation'),
    ],
  },
  'artstil-advertising-store': {
    coverAlt: { ru: 'АРТстиль: главная интернет-магазина', en: 'ARTstil: online store home page' },
    shots: [
      wide('Главная страница', 'Home page'),
      wide('Каталог', 'Catalog'),
      wide('Категория товаров', 'Product category'),
      wide('Калькуляторы стоимости: световые короба', 'Price calculators: light boxes'),
      { width: 585, height: 1266, caption: { ru: 'Мобильная версия', en: 'Mobile version' } },
    ],
  },
  'docmind-rag-assistant': {
    coverAlt: { ru: 'DocMind: ответ по загруженному PDF со ссылками на страницы', en: 'DocMind: an answer from an uploaded PDF with page citations' },
    shots: [
      wide('Вопрос к загруженному PDF: ответ со ссылками на страницы', 'Question to an uploaded PDF: answer with page citations'),
      wide('Вопрос на русском, ответ из английского документа; фрагмент-источник', 'Question in Russian answered from an English document; the source passage'),
      wide('Уточняющий вопрос в том же чате', 'Follow-up question in the same chat'),
      wide('Чаты, загрузка файлов и режимы поиска', 'Chats, file upload and search modes'),
    ],
  },
  'priceradar-price-forecasting': {
    coverAlt: { ru: 'PriceRadar: дашборд цен с прогнозом', en: 'PriceRadar: price dashboard with a forecast' },
    shots: [
      { width: 1440, height: 1010, caption: { ru: 'Сигнал «Покупать»: история цены и прогноз на 14 дней', en: '“Buy” signal: price history and a 14-day forecast' } },
      { width: 1440, height: 1010, caption: { ru: 'Сигнал «Подождать»: модель ждёт снижения цены', en: '“Wait” signal: the model expects a price drop' } },
      { width: 1440, height: 1010, caption: { ru: 'Тёмная тема и алерты в Telegram', en: 'Dark theme and Telegram alerts' } },
      { width: 585, height: 996, caption: { ru: 'Мобильная версия', en: 'Mobile version' } },
    ],
  },
};

export const caseCoverUrl = (slug: string): string => `/img/projects/${slug}/cover.webp`;
export const caseShotUrl = (slug: string, index: number): string => `/img/projects/${slug}/${index + 1}.webp`;
/** JPEG copy of the cover for link previews: some messengers don't show WebP previews. */
export const caseOgImageUrl = (slug: string): string => `/img/projects/${slug}/cover.jpg`;
