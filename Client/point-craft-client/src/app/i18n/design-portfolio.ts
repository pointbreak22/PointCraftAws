import { ContentLocale, Locale, withRomanian } from '../interfaces/locale';
import { DESIGN_PORTFOLIO_RO } from './ro/design-portfolio.ro';

/**
 * Design portfolio on /design («Работы»). The works are our designer's Behance projects
 * (https://www.behance.net/frostellart); the pictures are kept locally as WebP in
 * public/img/design-portfolio/<slug>/: cover.webp (960×720) and 1.webp, 2.webp, … (shots, in order).
 * Sitemap image entries: SeoController.DesignPortfolioImageCounts — keep the shot counts in sync.
 */
export interface PortfolioShot {
  width: number;
  height: number;
  caption: Record<Locale, string>;
}

export interface PortfolioWorkText {
  title: string;
  category: string;
  description: string;
  tags: string[];
}

export interface PortfolioWork {
  slug: string;
  /** The project on Behance. */
  behanceUrl: string;
  /** Related design service (i18n/design-services.ts slug). */
  service: string;
  text: Record<Locale, PortfolioWorkText>;
  coverAlt: Record<Locale, string>;
  shots: PortfolioShot[];
}

export const PORTFOLIO_COVER_SIZE = { width: 960, height: 720 } as const;
export const DESIGNER_BEHANCE_URL = 'https://www.behance.net/frostellart';

type BaseShot = Omit<PortfolioShot, 'caption'> & { caption: Record<ContentLocale, string> };
type BaseWork = Omit<PortfolioWork, 'text' | 'coverAlt' | 'shots'> & {
  text: Record<ContentLocale, PortfolioWorkText>;
  coverAlt: Record<ContentLocale, string>;
  shots: BaseShot[];
};

const slide = (ru: string, en: string): BaseShot => ({ width: 1400, height: 788, caption: { ru, en } });

const BASE_DESIGN_PORTFOLIO: BaseWork[] = [
  {
    slug: 'grido-coffee-to-go',
    behanceUrl: 'https://www.behance.net/gallery/255629885/GRIDO-COFFEE-TO-GO',
    service: 'logo-branding',
    text: {
      ru: {
        title: 'GRIDO Coffee to Go — айдентика кофейни',
        category: 'Айдентика и упаковка',
        description:
          'Концепт фирменного стиля кофейни навынос: бриф и мудборд, наброски, логотип и его построение, цвета и типографика, фирменный паттерн, упаковка стаканов, снеков и пакетов, рекламный плакат.',
        tags: ['Логотип', 'Брендбук', 'Упаковка', 'Паттерн', 'Плакат'],
      },
      en: {
        title: 'GRIDO Coffee to Go — coffee shop identity',
        category: 'Brand identity & packaging',
        description:
          'A concept brand identity for a takeaway coffee shop: brief and moodboard, sketches, logo and its construction, colors and typography, a brand pattern, packaging for cups, snacks and bags, and an ad poster.',
        tags: ['Logo', 'Brand guide', 'Packaging', 'Pattern', 'Poster'],
      },
    },
    coverAlt: { ru: 'GRIDO Coffee to Go: титульный слайд айдентики', en: 'GRIDO Coffee to Go: identity title slide' },
    shots: [
      slide('Титульный слайд', 'Title slide'),
      slide('О бренде', 'About the brand'),
      slide('Цели и задачи айдентики', 'Identity goals'),
      slide('Бриф-карта', 'Brief'),
      slide('Метафора и артефакты бренда', 'Brand metaphor and artifacts'),
      slide('Концепция: кофе, онигири, пирог, батончик, пакет', 'Concept: coffee, onigiri, pie, protein bar, bag'),
      slide('Упаковка продуктов питания', 'Food packaging'),
      slide('Стаканы для напитков', 'Drink cups'),
      slide('Фирменный пакет', 'Branded paper bag'),
      slide('Мудборд', 'Moodboard'),
      slide('Наброски', 'Sketches'),
      slide('Построение логотипа', 'Logo construction'),
      slide('Логотип', 'Logo'),
      slide('Цветовые решения логотипа', 'Logo color versions'),
      slide('Фирменные цвета', 'Brand colors'),
      slide('Типографика', 'Typography'),
      slide('Фирменный паттерн', 'Brand pattern'),
      slide('Рекламный плакат', 'Ad poster'),
      slide('Плакат в городской среде', 'Poster in the city'),
      slide('Финальный слайд', 'Closing slide'),
    ],
  },
  {
    slug: 'trailpeak-banner',
    behanceUrl: 'https://www.behance.net/gallery/256357295/Banners-(bannery)',
    service: 'social-media-design',
    text: {
      ru: {
        title: 'Рекламный баннер куртки TRAILPEAK',
        category: 'Баннеры',
        description:
          'Рекламный баннер одежды для соцсетей и маркетплейсов: сильный заголовок, преимущества с иконками, плашка скидки и логотип бренда на атмосферном фото.',
        tags: ['Баннер', 'Реклама', 'Соцсети', 'Photoshop'],
      },
      en: {
        title: 'TRAILPEAK jacket ad banner',
        category: 'Banners',
        description:
          'An apparel ad banner for social media and marketplaces: a strong headline, benefits with icons, a discount badge and the brand logo over an atmospheric photo.',
        tags: ['Banner', 'Advertising', 'Social media', 'Photoshop'],
      },
    },
    coverAlt: { ru: 'Баннер водостойкой куртки TRAILPEAK', en: 'TRAILPEAK waterproof jacket banner' },
    shots: [{ width: 1080, height: 1350, caption: { ru: 'Баннер 1080×1350 для соцсетей', en: '1080×1350 social media banner' } }],
  },
  {
    slug: 'vector-emblems',
    behanceUrl: 'https://www.behance.net/gallery/255876577/Vector-emblems-(vektornye-emblemy)',
    service: 'graphic-design',
    text: {
      ru: {
        title: 'Векторные эмблемы',
        category: 'Иконки и эмблемы',
        description:
          'Круглые эмблемы в flat-стиле — маяк и ракета. Чистый вектор, который подходит для иконок, стикеров, бейджей, мерча и оформления соцсетей.',
        tags: ['Вектор', 'Flat', 'Иконки', 'Illustrator'],
      },
      en: {
        title: 'Vector emblems',
        category: 'Icons & emblems',
        description:
          'Round flat-style emblems — a lighthouse and a rocket. Clean vector art that works for icons, stickers, badges, merch and social media.',
        tags: ['Vector', 'Flat', 'Icons', 'Illustrator'],
      },
    },
    coverAlt: { ru: 'Векторные эмблемы: маяк и ракета', en: 'Vector emblems: a lighthouse and a rocket' },
    shots: [
      { width: 800, height: 800, caption: { ru: 'Эмблема «Маяк»', en: 'Lighthouse emblem' } },
      { width: 800, height: 800, caption: { ru: 'Эмблема «Ракета»', en: 'Rocket emblem' } },
    ],
  },
  {
    slug: 'art-supplies-pattern',
    behanceUrl: 'https://www.behance.net/gallery/256358023/Patterns-(patterny)',
    service: 'packaging-design',
    text: {
      ru: {
        title: 'Паттерн с принадлежностями для творчества',
        category: 'Паттерны',
        description:
          'Бесшовный паттерн, созданный в Adobe Illustrator: кисти, краски, палитры и блокноты. Подходит для упаковки, текстиля, обоев и фирменных носителей.',
        tags: ['Паттерн', 'Бесшовный', 'Текстиль', 'Illustrator'],
      },
      en: {
        title: 'Art & craft supplies pattern',
        category: 'Patterns',
        description:
          'A seamless pattern made in Adobe Illustrator: brushes, paints, palettes and sketchbooks. Works for packaging, textiles, wallpapers and branded materials.',
        tags: ['Pattern', 'Seamless', 'Textile', 'Illustrator'],
      },
    },
    coverAlt: { ru: 'Паттерн с кистями, красками и палитрами', en: 'Pattern with brushes, paints and palettes' },
    shots: [{ width: 1400, height: 2685, caption: { ru: 'Бесшовный паттерн', en: 'Seamless pattern' } }],
  },
  {
    slug: 'decorative-lettering',
    behanceUrl: 'https://www.behance.net/gallery/256425179/Decorative-lettering-(dekorativnye-nadpisi)',
    service: 'logo-branding',
    text: {
      ru: {
        title: 'Декоративный леттеринг',
        category: 'Леттеринг',
        description:
          'Каллиграфические надписи Sabotage и Original — основа для логотипа, принта на одежде, обложки или упаковки.',
        tags: ['Леттеринг', 'Каллиграфия', 'Типографика'],
      },
      en: {
        title: 'Decorative lettering',
        category: 'Lettering',
        description:
          'Calligraphic lettering “Sabotage” and “Original” — a base for a logo, an apparel print, a cover or packaging.',
        tags: ['Lettering', 'Calligraphy', 'Typography'],
      },
    },
    coverAlt: { ru: 'Леттеринг Sabotage и Original', en: '“Sabotage” and “Original” lettering' },
    shots: [slide('Надпись Sabotage', '“Sabotage” lettering'), slide('Надпись Original', '“Original” lettering')],
  },
  {
    slug: 'minimal-art',
    behanceUrl: 'https://www.behance.net/gallery/255868667/Arts-(arty)',
    service: 'graphic-design',
    text: {
      ru: {
        title: 'Минималистичные арты',
        category: 'Иллюстрации',
        description:
          'Векторные иллюстрации в минималистичном стиле: яркие плоские формы и чистая композиция. Для постеров, обложек, соцсетей и мерча.',
        tags: ['Иллюстрация', 'Минимализм', 'Вектор'],
      },
      en: {
        title: 'Minimalist art',
        category: 'Illustrations',
        description:
          'Minimalist vector illustrations: bold flat shapes and a clean composition. For posters, covers, social media and merch.',
        tags: ['Illustration', 'Minimalism', 'Vector'],
      },
    },
    coverAlt: { ru: 'Минималистичный арт: заснеженная ветка ели', en: 'Minimalist art: a snowy fir branch' },
    shots: [
      { width: 1202, height: 599, caption: { ru: 'Серия «Губы»', en: '“Lips” series' } },
      { width: 1000, height: 800, caption: { ru: 'Заснеженная ветка', en: 'Snowy branch' } },
      { width: 1000, height: 800, caption: { ru: 'Дерево', en: 'Tree' } },
    ],
  },
];

export const DESIGN_PORTFOLIO: PortfolioWork[] = BASE_DESIGN_PORTFOLIO.map((work) => {
  const ro = DESIGN_PORTFOLIO_RO[work.slug];
  return {
    ...work,
    text: withRomanian(work.text, ro?.text),
    coverAlt: withRomanian(work.coverAlt, ro?.coverAlt),
    shots: work.shots.map((shot, index) => ({ ...shot, caption: withRomanian(shot.caption, ro?.captions[index]) })),
  };
});

export const portfolioCoverUrl = (slug: string): string => `/img/design-portfolio/${slug}/cover.webp`;
export const portfolioShotUrl = (slug: string, index: number): string => `/img/design-portfolio/${slug}/${index + 1}.webp`;
