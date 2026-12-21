import { ContentLocale, Locale, withRomanian } from '../interfaces/locale';
import { DESIGN_SERVICES_RO } from './ro/design-services.ro';

/** Card-level text of a design service (the /design grid, footer, contact form). */
export interface DesignServiceText {
  title: string;
  description: string;
  features: string[];
  audience: string;
}

export interface DesignService {
  slug: string;
  /** Symbol id in public/svg/icons.svg. */
  icon: string;
  text: Record<Locale, DesignServiceText>;
}

// The design section (/design, /design/:slug) is static content, not CMS — it has nothing in common
// with the development services in the database, so the two sections never mix. Long page texts live
// in design-service-details.ts (lazy). Sitemap slugs: SeoController.DesignSlugs — keep both in sync.
// Order: graphic design first (the owner's priority), the rest by demand on freelance marketplaces and in search.
const BASE_DESIGN_SERVICES: (Omit<DesignService, 'text'> & { text: Record<ContentLocale, DesignServiceText> })[] = [
  {
    slug: 'graphic-design',
    icon: 'palette',
    text: {
      ru: {
        title: 'Графический дизайн и полиграфия',
        description: 'Баннеры, листовки, буклеты, каталоги, меню и наружная реклама — макеты, готовые к печати и публикации.',
        features: ['Баннеры для сайта и рекламы', 'Листовки, буклеты, каталоги, меню', 'Наружная реклама и вывески', 'Подготовка файлов к печати'],
        audience: 'Магазины, кафе, мероприятия, бизнес',
      },
      en: {
        title: 'Graphic design & print',
        description: 'Banners, flyers, brochures, catalogs, menus and outdoor ads — layouts ready for print and publishing.',
        features: ['Website and ad banners', 'Flyers, brochures, catalogs, menus', 'Outdoor ads and signage', 'Print-ready file preparation'],
        audience: 'Shops, cafés, events, businesses',
      },
    },
  },
  {
    slug: 'web-design',
    icon: 'layout',
    text: {
      ru: {
        title: 'Веб-дизайн сайтов и лендингов',
        description: 'Дизайн сайтов, лендингов и интернет-магазинов в Figma: от структуры и прототипа до адаптивных макетов, готовых к вёрстке.',
        features: ['Структура и прототип страниц', 'Адаптив: десктоп, планшет, мобильный', 'UI-кит и стили для разработчика', 'Макеты под SEO и конверсию'],
        audience: 'Бизнес, стартапы, эксперты',
      },
      en: {
        title: 'Website & landing page design',
        description: 'Design of websites, landing pages and online stores in Figma: from structure and prototype to responsive mockups ready for development.',
        features: ['Page structure and prototype', 'Responsive: desktop, tablet, mobile', 'UI kit and styles for developers', 'Layouts built for SEO and conversion'],
        audience: 'Businesses, startups, experts',
      },
    },
  },
  {
    slug: 'ui-ux-design',
    icon: 'smartphone',
    text: {
      ru: {
        title: 'UI/UX-дизайн приложений и сервисов',
        description: 'Проектирование интерфейсов мобильных и веб-приложений, SaaS и личных кабинетов: сценарии, прототипы, дизайн-система.',
        features: ['Пользовательские сценарии и CJM', 'Кликабельный прототип в Figma', 'Дизайн-система и компоненты', 'Аудит и редизайн существующего UI'],
        audience: 'Продукты, SaaS, мобильные приложения',
      },
      en: {
        title: 'UI/UX design for apps & services',
        description: 'Interface design for mobile and web apps, SaaS products and dashboards: user flows, prototypes and a design system.',
        features: ['User flows and journey maps', 'Clickable Figma prototype', 'Design system and components', 'UX audit and redesign of an existing UI'],
        audience: 'Products, SaaS, mobile apps',
      },
    },
  },
  {
    slug: 'logo-branding',
    icon: 'pen-tool',
    text: {
      ru: {
        title: 'Логотип и фирменный стиль',
        description: 'Разработка логотипа, фирменного стиля и брендбука: знак, шрифты, цвета и носители, по которым бренд узнают.',
        features: ['Логотип в нескольких концепциях', 'Цвета, шрифты, графические элементы', 'Брендбук или гайдлайн', 'Визитки, бланки, аватары для соцсетей'],
        audience: 'Новые бренды и ребрендинг',
      },
      en: {
        title: 'Logo & brand identity',
        description: 'Logo, brand identity and brand book design: the mark, typefaces, colors and touchpoints your brand is recognized by.',
        features: ['Logo in several concepts', 'Colors, typefaces, graphic elements', 'Brand book or guidelines', 'Business cards, letterheads, social avatars'],
        audience: 'New brands and rebrands',
      },
    },
  },
  {
    slug: 'marketplace-design',
    icon: 'shopping-bag',
    text: {
      ru: {
        title: 'Карточки и инфографика для маркетплейсов',
        description: 'Дизайн карточек товаров и инфографики для Wildberries, Ozon, Яндекс Маркета и Amazon: слайды, которые продают и проходят модерацию.',
        features: ['Главный слайд под клик в выдаче', 'Инфографика с преимуществами товара', 'Rich-контент и A+ страницы', 'Учёт требований площадки'],
        audience: 'Селлеры и бренды на маркетплейсах',
      },
      en: {
        title: 'Marketplace product cards & infographics',
        description: 'Product card and infographic design for Amazon, Wildberries, Ozon and other marketplaces: images that sell and pass moderation.',
        features: ['Main image built for the click in search', 'Infographics with product benefits', 'Rich content and A+ pages', 'Marketplace requirements taken into account'],
        audience: 'Marketplace sellers and brands',
      },
    },
  },
  {
    slug: 'social-media-design',
    icon: 'megaphone',
    text: {
      ru: {
        title: 'Дизайн для соцсетей и рекламы',
        description: 'Оформление Instagram, Telegram, VK и YouTube, шаблоны постов и сторис, рекламные креативы для таргета.',
        features: ['Шаблоны постов и сторис', 'Обложки, аватары, хайлайты', 'Рекламные креативы в разных форматах', 'Превью и обложки для YouTube'],
        audience: 'Блогеры, SMM, бизнес в соцсетях',
      },
      en: {
        title: 'Social media & ad creative design',
        description: 'Visual design for Instagram, Telegram, Facebook and YouTube, post and story templates, ad creatives for paid campaigns.',
        features: ['Post and story templates', 'Covers, avatars, highlights', 'Ad creatives in every format', 'YouTube thumbnails and channel art'],
        audience: 'Creators, SMM teams, businesses',
      },
    },
  },
  {
    slug: 'presentation-design',
    icon: 'presentation',
    text: {
      ru: {
        title: 'Дизайн презентаций',
        description: 'Презентации для инвесторов, продаж и выступлений: структура, визуализация данных и шаблон в PowerPoint, Keynote или Google Slides.',
        features: ['Питч-деки для инвесторов', 'Коммерческие предложения', 'Инфографика, схемы, графики', 'Редактируемый шаблон под бренд'],
        audience: 'Стартапы, отделы продаж, спикеры',
      },
      en: {
        title: 'Presentation design',
        description: 'Decks for investors, sales and talks: structure, data visualization and a template in PowerPoint, Keynote or Google Slides.',
        features: ['Investor pitch decks', 'Sales proposals', 'Infographics, diagrams, charts', 'Editable on-brand template'],
        audience: 'Startups, sales teams, speakers',
      },
    },
  },
  {
    slug: 'packaging-design',
    icon: 'package',
    text: {
      ru: {
        title: 'Дизайн упаковки и этикеток',
        description: 'Упаковка, этикетки и стикеры, которые выделяют товар на полке и на фото: от концепции до файлов для типографии.',
        features: ['Концепция упаковки под бренд', 'Этикетки, стикеры, коробки', '3D-визуализация для карточек', 'Подготовка к печати по ТЗ типографии'],
        audience: 'Производители и локальные бренды',
      },
      en: {
        title: 'Packaging & label design',
        description: 'Packaging, labels and stickers that make the product stand out on the shelf and in photos: from concept to print files.',
        features: ['On-brand packaging concept', 'Labels, stickers, boxes', '3D mockups for product listings', 'Print files to the printer’s spec'],
        audience: 'Manufacturers and local brands',
      },
    },
  },
];

export const DESIGN_SERVICES: DesignService[] = BASE_DESIGN_SERVICES.map((service) => ({
  ...service,
  text: withRomanian(service.text, DESIGN_SERVICES_RO[service.slug]),
}));

export function findDesignService(slug: string): DesignService | undefined {
  return DESIGN_SERVICES.find((service) => service.slug === slug);
}
