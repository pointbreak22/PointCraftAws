import { ContentLocale, Locale, withRomanian } from '../interfaces/locale';
import { DESIGN_SERVICE_DETAILS_RO } from './ro/design-service-details.ro';

/** Long texts of a design service page (see design-services.ts), imported only by the lazy DesignServicePage. */
export interface DesignServiceDetails {
  /** Body paragraphs: what the service is and how the work goes. */
  body: string[];
  /** What the client receives at the end. */
  deliverables: string[];
  /** <title> of the page, written around what people type into search. */
  seoTitle: string;
  /** Snippet text, under ~160 characters. */
  seoDescription: string;
  keywords: string[];
}

// Rule for these texts: no fixed timelines or prices — everything depends on the brief.
const BASE_DESIGN_SERVICE_DETAILS: Record<string, Record<ContentLocale, DesignServiceDetails>> = {
  'web-design': {
    ru: {
      body: [
        'Сайт встречает клиента раньше, чем вы. Поэтому веб-дизайн начинается не с красивых картинок, а со структуры: кто приходит на страницу, что он ищет и какое действие должен совершить — оставить заявку, купить, записаться.',
        'Сначала собираем прототип: блоки, порядок, тексты-заглушки, призывы к действию. Когда логика согласована, рисуем дизайн в Figma — для десктопа, планшета и телефона, с состояниями кнопок, форм и меню.',
        'На выходе — макеты, по которым любой разработчик сверстает сайт без догадок: UI-кит, сетка, цвета, шрифты, иконки и экспортированная графика. Если нужно, сайт можно сразу передать в разработку.',
      ],
      deliverables: ['Прототип страниц', 'Адаптивные макеты в Figma', 'UI-кит: цвета, шрифты, компоненты', 'Экспорт графики и иконок', 'Рекомендации по текстам и SEO-структуре'],
      seoTitle: 'Веб-дизайн сайта и лендинга на заказ в Figma',
      seoDescription: 'Дизайн сайтов, лендингов и интернет-магазинов: прототип, адаптивные макеты в Figma, UI-кит для разработчика. Структура под заявки и SEO.',
      keywords: ['веб-дизайн', 'дизайн сайта', 'дизайн лендинга', 'заказать дизайн сайта', 'дизайн интернет-магазина', 'макет сайта в Figma', 'редизайн сайта'],
    },
    en: {
      body: [
        'Your website meets the customer before you do. That is why web design starts with structure, not pretty pictures: who comes to the page, what they look for and what they should do — send a request, buy, book.',
        'First we build a prototype: blocks, their order, placeholder copy and calls to action. Once the logic is agreed, we design it in Figma for desktop, tablet and phone, including button, form and menu states.',
        'You get mockups any developer can build without guessing: a UI kit, grid, colors, typefaces, icons and exported graphics. If needed, the site can go straight into development.',
      ],
      deliverables: ['Page prototype', 'Responsive Figma mockups', 'UI kit: colors, typefaces, components', 'Exported graphics and icons', 'Copy and SEO structure recommendations'],
      seoTitle: 'Website & landing page design in Figma',
      seoDescription: 'Design of websites, landing pages and online stores: prototype, responsive Figma mockups and a UI kit for developers, structured for leads and SEO.',
      keywords: ['web design', 'website design', 'landing page design', 'hire web designer', 'online store design', 'Figma website mockup', 'website redesign'],
    },
  },
  'ui-ux-design': {
    ru: {
      body: [
        'Хороший интерфейс незаметен: человек просто делает то, зачем пришёл. UI/UX-дизайн — это сначала сценарии и логика экранов, и только потом цвета и кнопки.',
        'Разбираем задачи пользователей и бизнеса, рисуем карту экранов и пользовательские пути, собираем кликабельный прототип в Figma, на котором можно проверить продукт ещё до разработки. Затем — визуальный дизайн и дизайн-система: компоненты, состояния, отступы и токены.',
        'Подходит для мобильных приложений, SaaS, CRM, личных кабинетов и админок. Если продукт уже есть, начнём с UX-аудита: найдём места, где пользователи путаются и уходят, и предложим редизайн.',
      ],
      deliverables: ['Пользовательские сценарии и карта экранов', 'Кликабельный прототип', 'Дизайн всех экранов и состояний', 'Дизайн-система в Figma', 'Спецификации для разработчиков'],
      seoTitle: 'UI/UX-дизайн мобильных приложений, SaaS и веб-сервисов',
      seoDescription: 'Проектирование интерфейсов: сценарии, прототип в Figma, дизайн экранов и дизайн-система для мобильных приложений, SaaS, CRM и личных кабинетов.',
      keywords: ['UI/UX дизайн', 'дизайн мобильного приложения', 'дизайн интерфейса', 'UX-аудит', 'дизайн SaaS', 'прототип приложения', 'дизайн-система'],
    },
    en: {
      body: [
        'A good interface is invisible: people simply do what they came for. UI/UX design starts with user flows and screen logic, and only then with colors and buttons.',
        'We work through user and business goals, map out screens and journeys, and build a clickable Figma prototype you can test before any code is written. Then comes the visual design and a design system: components, states, spacing and tokens.',
        'It fits mobile apps, SaaS products, CRMs, client portals and admin panels. If the product already exists, we start with a UX audit to find where users get stuck and drop off, and propose a redesign.',
      ],
      deliverables: ['User flows and screen map', 'Clickable prototype', 'All screens and states designed', 'Design system in Figma', 'Developer specs'],
      seoTitle: 'UI/UX design for mobile apps, SaaS & web services',
      seoDescription: 'Interface design: user flows, Figma prototype, screen design and a design system for mobile apps, SaaS products, CRMs and client portals.',
      keywords: ['UI/UX design', 'mobile app design', 'interface design', 'UX audit', 'SaaS design', 'app prototype', 'design system'],
    },
  },
  'logo-branding': {
    ru: {
      body: [
        'Логотип — это лицо бренда, а фирменный стиль — то, по чему вас узнают даже без логотипа: цвета, шрифты, графика, тон.',
        'Работа начинается с брифа: чем вы занимаетесь, кто ваши клиенты, кто конкуренты и каким бренд должен ощущаться. Дальше — несколько концепций логотипа, доработка выбранной и сборка фирменного стиля вокруг неё.',
        'Логотип делаем в векторе, в версиях для светлого и тёмного фона, для аватарки и фавиконки. Правила использования собираем в брендбук или короткий гайдлайн, чтобы стиль не разваливался в руках разных подрядчиков.',
      ],
      deliverables: ['Логотип в векторе (SVG, PDF, PNG)', 'Цветовая палитра и шрифты', 'Графические элементы и паттерны', 'Брендбук или гайдлайн', 'Макеты носителей: визитки, бланки, соцсети'],
      seoTitle: 'Разработка логотипа и фирменного стиля, брендбук',
      seoDescription: 'Создание логотипа, фирменного стиля и брендбука: несколько концепций, векторные файлы, цвета, шрифты и носители для нового бренда или ребрендинга.',
      keywords: ['разработка логотипа', 'заказать логотип', 'фирменный стиль', 'брендбук', 'айдентика', 'ребрендинг', 'дизайн логотипа'],
    },
    en: {
      body: [
        'A logo is the face of a brand, and the brand identity is what people recognize you by even without it: colors, typefaces, graphics and tone.',
        'Work starts with a brief: what you do, who your customers and competitors are, and how the brand should feel. Then come several logo concepts, refinement of the chosen one and an identity built around it.',
        'The logo is delivered in vector, in versions for light and dark backgrounds, avatars and favicons. The usage rules go into a brand book or short guidelines, so the style holds together across different contractors.',
      ],
      deliverables: ['Vector logo (SVG, PDF, PNG)', 'Color palette and typefaces', 'Graphic elements and patterns', 'Brand book or guidelines', 'Touchpoint mockups: business cards, letterheads, social media'],
      seoTitle: 'Logo design & brand identity, brand book',
      seoDescription: 'Logo, brand identity and brand book design: several concepts, vector files, colors, typefaces and touchpoints for a new brand or a rebrand.',
      keywords: ['logo design', 'custom logo', 'brand identity', 'brand book', 'branding', 'rebranding', 'visual identity'],
    },
  },
  'marketplace-design': {
    ru: {
      body: [
        'На маркетплейсе покупатель видит сначала картинку, а уже потом цену и отзывы. Главный слайд решает, кликнут ли на товар в выдаче, а остальные — купят ли его.',
        'Изучаем товар, конкурентов в категории и вопросы покупателей, затем собираем серию слайдов: главный, преимущества, размеры и состав, сценарии использования, комплектация. Учитываем требования площадки к размерам, тексту и фону, чтобы карточка прошла модерацию.',
        'Делаем карточки для Wildberries, Ozon, Яндекс Маркета, Мегамаркета и Amazon, а также rich-контент и A+ страницы. Можно заказать одну карточку на пробу или оформление всей линейки в едином стиле.',
      ],
      deliverables: ['Главный слайд и серия инфографики', 'Rich-контент / A+ контент', 'Единый стиль для линейки товаров', 'Файлы в размерах площадки', 'Исходники для будущих правок'],
      seoTitle: 'Дизайн карточек товаров и инфографика для Wildberries и Ozon',
      seoDescription: 'Дизайн карточек и инфографики для маркетплейсов: Wildberries, Ozon, Яндекс Маркет, Amazon. Главный слайд под клик, преимущества товара, rich-контент.',
      keywords: ['дизайн карточек для маркетплейсов', 'инфографика для Wildberries', 'карточки для Ozon', 'дизайн карточки товара', 'rich-контент', 'инфографика для маркетплейсов'],
    },
    en: {
      body: [
        'On a marketplace, shoppers see the image before the price or the reviews. The main image decides whether the product gets clicked in search; the rest decide whether it gets bought.',
        'We study the product, competitors in the category and buyer questions, then build a series of slides: main image, benefits, sizes and materials, use cases and what is in the box. Marketplace rules on size, text and background are followed so the listing passes moderation.',
        'We design listings for Amazon, Wildberries, Ozon and other marketplaces, plus rich content and A+ pages. You can start with one product as a trial or have the whole range designed in one style.',
      ],
      deliverables: ['Main image and infographic series', 'Rich / A+ content', 'One style across the product range', 'Files sized for the marketplace', 'Source files for future edits'],
      seoTitle: 'Marketplace product listing design & infographics',
      seoDescription: 'Product image and infographic design for Amazon, Wildberries, Ozon and more: a main image built for clicks, product benefits and A+ content.',
      keywords: ['marketplace listing design', 'Amazon product images', 'product infographics', 'A+ content design', 'Wildberries infographics', 'product card design'],
    },
  },
  'graphic-design': {
    ru: {
      body: [
        'Графический дизайн — это всё, что бизнес показывает людям на бумаге и на экране помимо сайта: баннеры, листовки, буклеты, каталоги, меню, вывески, афиши.',
        'Каждый макет делаем под конкретную задачу и место: что увидят на расстоянии, что прочтут вблизи, какой текст поместится. Для печати готовим файлы по требованиям типографии — вылеты, цветовой профиль, разрешение.',
        'Если у вас уже есть фирменный стиль, работаем в нём; если нет — можем собрать базовые правила, чтобы все материалы выглядели как одна семья.',
      ],
      deliverables: ['Макеты в нужных форматах', 'Файлы для печати (PDF, CMYK, вылеты)', 'Версии для экрана и соцсетей', 'Исходники для правок'],
      seoTitle: 'Графический дизайн: баннеры, листовки, буклеты, полиграфия',
      seoDescription: 'Графический дизайн на заказ: баннеры, листовки, буклеты, каталоги, меню и наружная реклама. Макеты под печать и публикацию в вашем фирменном стиле.',
      keywords: ['графический дизайн', 'дизайн баннера', 'дизайн листовки', 'дизайн буклета', 'дизайн полиграфии', 'дизайн меню', 'наружная реклама'],
    },
    en: {
      body: [
        'Graphic design covers everything a business shows people on paper and on screen besides its website: banners, flyers, brochures, catalogs, menus, signs and posters.',
        'Each layout is designed for a specific task and place: what is seen from a distance, what is read up close, how much text fits. For print, files are prepared to the printer’s requirements — bleed, color profile and resolution.',
        'If you already have a brand identity, we work within it; if not, we can set basic rules so all your materials look like one family.',
      ],
      deliverables: ['Layouts in the formats you need', 'Print files (PDF, CMYK, bleed)', 'Screen and social versions', 'Source files for edits'],
      seoTitle: 'Graphic design: banners, flyers, brochures & print',
      seoDescription: 'Custom graphic design: banners, flyers, brochures, catalogs, menus and outdoor ads. Print-ready and publish-ready layouts in your brand style.',
      keywords: ['graphic design', 'banner design', 'flyer design', 'brochure design', 'print design', 'menu design', 'outdoor advertising design'],
    },
  },
  'social-media-design': {
    ru: {
      body: [
        'Лента в соцсетях — это витрина. Единый визуальный стиль делает аккаунт узнаваемым и экономит время: новые посты собираются из готовых шаблонов за минуты.',
        'Разрабатываем оформление профиля (аватар, обложки, хайлайты), шаблоны постов, каруселей и сторис, а также рекламные креативы для таргета во всех нужных размерах. Для YouTube — превью, которые хочется открыть, и оформление канала.',
        'Шаблоны отдаём в Figma или Canva, чтобы вы или ваш SMM-специалист могли менять тексты и фото без дизайнера.',
      ],
      deliverables: ['Оформление профиля', 'Шаблоны постов, каруселей и сторис', 'Рекламные креативы в разных форматах', 'Превью и оформление YouTube', 'Редактируемые шаблоны в Figma или Canva'],
      seoTitle: 'Дизайн для соцсетей: оформление Instagram, Telegram, креативы',
      seoDescription: 'Оформление соцсетей и рекламные креативы: шаблоны постов и сторис, обложки, аватары, превью для YouTube, креативы для таргетированной рекламы.',
      keywords: ['оформление соцсетей', 'дизайн для Instagram', 'оформление Telegram-канала', 'рекламные креативы', 'шаблоны сторис', 'превью для YouTube', 'дизайн постов'],
    },
    en: {
      body: [
        'A social feed is a shop window. A consistent visual style makes the account recognizable and saves time: new posts are assembled from ready templates in minutes.',
        'We design the profile (avatar, covers, highlights), post, carousel and story templates, and ad creatives for paid campaigns in every size you need. For YouTube — thumbnails people want to click and channel art.',
        'Templates are delivered in Figma or Canva, so you or your SMM specialist can change copy and photos without a designer.',
      ],
      deliverables: ['Profile design', 'Post, carousel and story templates', 'Ad creatives in every format', 'YouTube thumbnails and channel art', 'Editable templates in Figma or Canva'],
      seoTitle: 'Social media design: Instagram, Telegram & ad creatives',
      seoDescription: 'Social media design and ad creatives: post and story templates, covers, avatars, YouTube thumbnails and creatives for paid social campaigns.',
      keywords: ['social media design', 'Instagram design', 'Telegram channel design', 'ad creatives', 'story templates', 'YouTube thumbnail design', 'post design'],
    },
  },
  'presentation-design': {
    ru: {
      body: [
        'Презентация должна вести слушателя к решению: инвестировать, купить, согласовать. Поэтому сначала выстраиваем логику и историю, а потом оформляем слайды.',
        'Помогаем со структурой и текстами, превращаем таблицы и цифры в понятные графики и схемы, подбираем визуал. Для питч-деков учитываем, что ищут инвесторы; для коммерческих предложений — что нужно увидеть клиенту, чтобы сказать «да».',
        'Делаем в PowerPoint, Keynote, Google Slides или Figma. Можно заказать разовую презентацию или фирменный шаблон, по которому команда будет собирать свои слайды сама.',
      ],
      deliverables: ['Структура и логика презентации', 'Дизайн всех слайдов', 'Графики, схемы, инфографика', 'Редактируемый файл', 'Фирменный шаблон для команды'],
      seoTitle: 'Дизайн презентаций на заказ: питч-деки, КП, выступления',
      seoDescription: 'Дизайн презентаций для инвесторов, продаж и выступлений: структура, инфографика, фирменный шаблон в PowerPoint, Keynote или Google Slides.',
      keywords: ['дизайн презентаций', 'заказать презентацию', 'питч-дек', 'презентация для инвесторов', 'дизайн коммерческого предложения', 'шаблон презентации'],
    },
    en: {
      body: [
        'A presentation should lead the audience to a decision: invest, buy, approve. So we first build the logic and the story, and only then design the slides.',
        'We help with structure and copy, turn tables and numbers into clear charts and diagrams, and choose the visuals. For pitch decks we keep in mind what investors look for; for sales proposals — what a client needs to see to say yes.',
        'We work in PowerPoint, Keynote, Google Slides or Figma. You can order a one-off deck or a branded template your team can use to build their own slides.',
      ],
      deliverables: ['Deck structure and storyline', 'All slides designed', 'Charts, diagrams, infographics', 'Editable file', 'Branded template for the team'],
      seoTitle: 'Presentation design: pitch decks, proposals & talks',
      seoDescription: 'Presentation design for investors, sales and talks: storyline, infographics and a branded template in PowerPoint, Keynote or Google Slides.',
      keywords: ['presentation design', 'pitch deck design', 'investor presentation', 'sales proposal design', 'PowerPoint design', 'presentation template'],
    },
  },
  'packaging-design': {
    ru: {
      body: [
        'Упаковка продаёт на полке и на фото в карточке товара. Она должна выделяться среди конкурентов, объяснять, что внутри, и соответствовать требованиям к маркировке.',
        'Начинаем с анализа категории и конкурентов, затем предлагаем концепции, дорабатываем выбранную и готовим развёртки под конкретную конструкцию: коробку, банку, пакет, этикетку или стикер.',
        'Делаем 3D-визуализации упаковки для сайта и маркетплейсов, а файлы для печати готовим по техническим требованиям вашей типографии.',
      ],
      deliverables: ['Концепции упаковки', 'Развёртки и этикетки', '3D-визуализации', 'Файлы для типографии', 'Варианты для линейки вкусов, размеров, серий'],
      seoTitle: 'Дизайн упаковки и этикеток на заказ',
      seoDescription: 'Дизайн упаковки, этикеток и стикеров: концепция под бренд, развёртки, 3D-визуализация для маркетплейсов и файлы для печати в типографии.',
      keywords: ['дизайн упаковки', 'дизайн этикетки', 'разработка упаковки', 'дизайн коробки', 'дизайн стикеров', 'упаковка для маркетплейса'],
    },
    en: {
      body: [
        'Packaging sells on the shelf and in product photos. It has to stand out from competitors, explain what is inside and meet labeling requirements.',
        'We start by analyzing the category and competitors, then offer concepts, refine the chosen one and prepare dielines for the actual format: box, jar, pouch, label or sticker.',
        'We create 3D packaging mockups for your website and marketplace listings, and prepare print files to your printer’s technical requirements.',
      ],
      deliverables: ['Packaging concepts', 'Dielines and labels', '3D mockups', 'Print-ready files', 'Variants for flavors, sizes and series'],
      seoTitle: 'Packaging & label design',
      seoDescription: 'Packaging, label and sticker design: an on-brand concept, dielines, 3D mockups for marketplaces and print-ready files for your printer.',
      keywords: ['packaging design', 'label design', 'custom packaging', 'box design', 'sticker design', 'product packaging design'],
    },
  },
};

export const DESIGN_SERVICE_DETAILS: Record<string, Record<Locale, DesignServiceDetails>> = Object.fromEntries(
  Object.entries(BASE_DESIGN_SERVICE_DETAILS).map(([slug, details]) => [slug, withRomanian(details, DESIGN_SERVICE_DETAILS_RO[slug])]),
);
