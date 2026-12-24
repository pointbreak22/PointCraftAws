import { ContentLocale } from '../interfaces/locale';
import { FaqItem } from './translations';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  /** Optional bullet list shown after the paragraphs. */
  list?: string[];
}

/** The long texts of an article (see blog-posts.ts), imported only by the lazy BlogPostPage. */
export interface BlogPostDetails {
  /** Opening paragraph under the H1: the question and the short answer. */
  lead: string;
  sections: BlogSection[];
  /** Short Q&A at the end of the article, also emitted as FAQPage markup. */
  faq: FaqItem[];
  /** <title> of the article, written around what people type into search. */
  seoTitle: string;
  /** Snippet text, under ~160 characters. */
  seoDescription: string;
  keywords: string[];
}

export const BLOG_POST_DETAILS: Record<string, Record<ContentLocale, BlogPostDetails>> = {
  'online-store-subscription-vs-custom': {
    ru: {
      lead:
        'Короткий ответ: подписка выгоднее, когда нужно запуститься быстро и дёшево, товаров немного, а стандартных функций платформы хватает. Магазин на заказ выгоднее на горизонте от полутора–двух лет и в тех случаях, когда нужны 1С, опт, нестандартная логика или свой дизайн: вы один раз платите за разработку, а сайт и код остаются вашими. Ниже — из чего складываются расходы в обоих вариантах и пример расчёта на три года.',
      sections: [
        {
          heading: 'Что такое магазин по подписке',
          paragraphs: [
            'Это готовая платформа: вы платите каждый месяц, а получаете шаблонный магазин, корзину, онлайн-оплату, личный кабинет покупателя и часто встроенную CRM с воронкой заявок. Запуск занимает дни, потому что всё уже сделано — нужно только загрузить товары и настроить оформление.',
            'В Молдове такие решения «под ключ» с CRM стоят примерно от 1 500 леев в месяц (около 85 $) на базовом тарифе, обычно при оплате за год. Мессенджеры, ИИ-ассистенты, телефония, перенос данных, интеграция с 1С и несколько магазинов, как правило, доступны только на старших тарифах или по отдельному запросу.',
          ],
        },
        {
          heading: 'Что такое магазин на заказ',
          paragraphs: [
            'Это сайт, который разрабатывают под ваш бизнес: дизайн, каталог, оплата, доставка и интеграции делаются так, как нужно вам, а не так, как позволяет платформа. Вы платите за разработку один раз, а дальше — только за хостинг, домен и доработки, когда они нужны.',
            'Главное отличие — владение. Код и база данных принадлежат вам: сайт можно перенести на другой сервер, отдать другому разработчику или развивать как угодно. Если вы перестанете платить подрядчику, магазин продолжит работать.',
          ],
        },
        {
          heading: 'Из чего складываются расходы',
          paragraphs: ['У подписки расходы ровные и бессрочные, у магазина на заказ — большой платёж на старте и небольшие потом:'],
          list: [
            'Подписка: ежемесячный тариф, доплата за дополнительных пользователей и функции, переход на старший тариф при росте. Платёж не заканчивается никогда.',
            'Заказ: разработка (разово), хостинг и домен — обычно 10–20 $ в месяц, доработки по часам, когда они нужны.',
            'Заказ, по желанию: пакет поддержки — абонентская плата за присмотр за сайтом, обновления, резервные копии и закреплённые часы на правки.',
          ],
        },
        {
          heading: 'Пример расчёта на 1–3 года',
          paragraphs: [
            'Условный пример для небольшого магазина. Подписка: базовый тариф около 85 $ в месяц или около 110 $ на тарифе с мессенджерами. Магазин на заказ: разработка от 1 500 $ (точная цена зависит от ТЗ), хостинг и домен около 15 $ в месяц, поддержка по часам.',
          ],
          list: [
            'За 1 год: подписка — около 1 000–1 300 $, свой магазин — около 1 700 $. Подписка дешевле.',
            'За 2 года: подписка — около 2 000–2 650 $, свой магазин — около 1 900 $. Примерно поровну.',
            'За 3 года: подписка — около 3 050–3 950 $, свой магазин — около 2 050 $ плюс доработки, если они были.',
            'С пакетом поддержки около 60 $ в месяц свой магазин за 3 года обойдётся примерно в 4 200 $ — это уже сопоставимо со старшим тарифом подписки, но с закреплёнными часами на доработки и сайтом в вашей собственности.',
          ],
        },
        {
          heading: 'Когда выбрать подписку',
          paragraphs: ['Подписка — хороший выбор, если:'],
          list: [
            'Вы только проверяете идею и не готовы вкладывать в разработку.',
            'Товаров немного, а доставка, оплата и скидки укладываются в стандартные настройки.',
            'Нужна простая CRM для заявок, и вас устраивает её логика.',
            'Важен запуск за несколько дней, а внешний вид — вторичен.',
          ],
        },
        {
          heading: 'Когда выгоднее магазин на заказ',
          paragraphs: ['Свой магазин окупается, если:'],
          list: [
            'Нужна интеграция с 1С, складом, маркетплейсами или своей CRM.',
            'Есть опт, B2B-цены, личные кабинеты для дилеров или нестандартный расчёт стоимости.',
            'Нужен свой дизайн, который отличает вас от конкурентов на той же платформе.',
            'Важно SEO: свой сайт можно настраивать без ограничений шаблона.',
            'Вы планируете работать больше полутора–двух лет и не хотите зависеть от тарифов и правил платформы.',
          ],
        },
        {
          heading: 'Вопросы, которые стоит задать до выбора',
          paragraphs: ['Перед тем как подписать договор с платформой или подрядчиком, уточните:'],
          list: [
            'Что будет с сайтом и данными, если перестать платить? Можно ли выгрузить товары, клиентов и заказы?',
            'Какие функции входят в базовый тариф, а за какие придётся доплатить или перейти на старший?',
            'Можно ли перенести сайт на свой сервер или к другому разработчику?',
            'Сколько стоит доработка, которой нет в платформе, и возможна ли она вообще?',
          ],
        },
        {
          heading: 'Итог',
          paragraphs: [
            'Подписка — это аренда: дешёвый вход, быстрый старт и постоянный платёж. Магазин на заказ — это покупка: дороже на старте, но через полтора–два года расходы выравниваются, а сайт остаётся вашим и растёт вместе с бизнесом. Если сомневаетесь, напишите нам: разберём ваш случай и посчитаем оба варианта честно, даже если для вас выгоднее окажется подписка.',
          ],
        },
      ],
      faq: [
        {
          question: 'Что будет с магазином на заказ, если не платить за поддержку?',
          answer: 'Он продолжит работать: вы платите только за хостинг и домен. Поддержка нужна, когда требуются правки, обновления или присмотр за сайтом, — по часам или пакетом.',
        },
        {
          question: 'Можно ли начать с подписки, а потом перейти на свой магазин?',
          answer: 'Да, если платформа позволяет выгрузить товары, клиентов и заказы. Мы переносим эти данные в новый сайт и настраиваем редиректы, чтобы не потерять позиции в поиске.',
        },
        {
          question: 'Сколько стоит магазин на заказ?',
          answer: 'Зависит от ТЗ: каталога, оплаты, доставки и интеграций. Ориентиры есть на странице цен, а точную оценку мы даём после короткого созвона.',
        },
        {
          question: 'Есть ли у своего магазина CRM?',
          answer: 'Можно подключить готовую CRM (amoCRM, Битрикс24 и другие) или сделать простую админку для заказов и заявок под ваш процесс.',
        },
      ],
      seoTitle: 'Интернет-магазин по подписке или на заказ: что выгоднее — расчёт на 3 года',
      seoDescription:
        'Магазин на платформе по подписке или разработка на заказ: сравнение расходов на 1–3 года, плюсы и минусы, кому что подходит. Молдова и удалённо.',
      keywords: [
        'интернет-магазин по подписке',
        'магазин по подписке или на заказ',
        'создание интернет-магазина Молдова',
        'интернет-магазин под ключ',
        'интернет-магазин с CRM',
        'сколько стоит интернет-магазин',
        'разработка интернет-магазина Кишинёв',
      ],
    },
    en: {
      lead:
        'Short answer: a subscription wins when you need to launch fast and cheap, the catalog is small and the platform’s standard features are enough. A custom store pays off over a horizon of a year and a half to two years, and whenever you need accounting integration, wholesale, custom logic or your own design: you pay for development once, and the site and its code stay yours. Below is what each option costs and a three-year example.',
      sections: [
        {
          heading: 'What a subscription store is',
          paragraphs: [
            'It is a ready-made platform: you pay every month and get a template store, cart, online payments, customer accounts and often a built-in CRM with a lead pipeline. Launch takes days, because everything already exists — you only upload products and adjust the look.',
            'In Moldova, turnkey solutions of this kind with a CRM start at about 1,500 MDL a month (around $85) on the basic plan, usually billed yearly. Messengers, AI assistants, telephony, data migration, accounting integration and multiple stores are typically only on higher plans or on request.',
          ],
        },
        {
          heading: 'What a custom store is',
          paragraphs: [
            'It is a site built around your business: design, catalog, payments, delivery and integrations work the way you need, not the way a platform allows. You pay for development once, and after that only for hosting, the domain and changes when you need them.',
            'The key difference is ownership. The code and the database are yours: the site can move to another server, go to another developer or grow in any direction. If you stop paying the contractor, the store keeps working.',
          ],
        },
        {
          heading: 'What the costs are made of',
          paragraphs: ['A subscription costs the same every month, forever; a custom store has one large payment up front and small ones later:'],
          list: [
            'Subscription: the monthly plan, extra users and features, and an upgrade as you grow. The payment never ends.',
            'Custom: development (once), hosting and domain — usually $10–20 a month, and hourly work when you need changes.',
            'Custom, optional: a support plan — a monthly fee for monitoring, updates, backups and reserved hours for changes.',
          ],
        },
        {
          heading: 'A 1–3 year example',
          paragraphs: [
            'An illustrative example for a small store. Subscription: about $85 a month on the basic plan, or about $110 on a plan with messengers. Custom store: development from $1,500 (the exact price depends on the spec), hosting and domain about $15 a month, support by the hour.',
          ],
          list: [
            'Over 1 year: subscription about $1,000–1,300, custom store about $1,700. The subscription is cheaper.',
            'Over 2 years: subscription about $2,000–2,650, custom store about $1,900. Roughly even.',
            'Over 3 years: subscription about $3,050–3,950, custom store about $2,050 plus any changes you ordered.',
            'With a support plan of about $60 a month, a custom store costs about $4,200 over 3 years — comparable to a higher subscription plan, but with reserved hours for changes and a site you own.',
          ],
        },
        {
          heading: 'When to choose a subscription',
          paragraphs: ['A subscription is a good choice if:'],
          list: [
            'You are only testing an idea and not ready to invest in development.',
            'The catalog is small, and delivery, payments and discounts fit the standard settings.',
            'You need a simple CRM for leads and its logic works for you.',
            'Launching in a few days matters more than the look.',
          ],
        },
        {
          heading: 'When a custom store pays off',
          paragraphs: ['Your own store pays off if:'],
          list: [
            'You need integration with accounting, a warehouse, marketplaces or your own CRM.',
            'You sell wholesale, have B2B prices, dealer accounts or non-standard pricing.',
            'You want your own design that sets you apart from competitors on the same platform.',
            'SEO matters: your own site can be tuned without template limits.',
            'You plan to run the store for more than a year and a half to two years and do not want to depend on a platform’s plans and rules.',
          ],
        },
        {
          heading: 'Questions to ask before choosing',
          paragraphs: ['Before signing with a platform or a contractor, ask:'],
          list: [
            'What happens to the site and data if I stop paying? Can I export products, customers and orders?',
            'Which features are in the basic plan, and which cost extra or need a higher plan?',
            'Can the site move to my own server or to another developer?',
            'How much does a feature the platform lacks cost, and is it possible at all?',
          ],
        },
        {
          heading: 'Bottom line',
          paragraphs: [
            'A subscription is renting: a cheap entry, a fast start and a payment that never stops. A custom store is buying: more expensive up front, but after a year and a half to two years the costs even out, and the site stays yours and grows with the business. If you are unsure, write to us: we will look at your case and compare both options honestly, even if a subscription turns out better for you.',
          ],
        },
      ],
      faq: [
        {
          question: 'What happens to a custom store if I stop paying for support?',
          answer: 'It keeps working: you only pay for hosting and the domain. Support is for when you need changes, updates or monitoring — by the hour or as a plan.',
        },
        {
          question: 'Can I start on a subscription and move to my own store later?',
          answer: 'Yes, if the platform lets you export products, customers and orders. We move that data to the new site and set up redirects so you keep your search rankings.',
        },
        {
          question: 'How much does a custom store cost?',
          answer: 'It depends on the spec: catalog, payments, delivery and integrations. Our prices page has starting points, and we give an exact estimate after a short call.',
        },
        {
          question: 'Does a custom store come with a CRM?',
          answer: 'You can connect an existing CRM (HubSpot, amoCRM, Bitrix24 and others) or get a simple admin panel for orders and leads built around your process.',
        },
      ],
      seoTitle: 'Subscription online store vs custom store: which pays off over 3 years',
      seoDescription:
        'An online store on a subscription platform or custom development: a 1–3 year cost comparison, pros and cons, and who each option fits.',
      keywords: [
        'subscription online store',
        'subscription vs custom ecommerce',
        'online store development moldova',
        'turnkey online store',
        'online store with crm',
        'custom online store cost',
      ],
    },
  },
  'competitor-price-parser-bitrix': {
    ru: {
      lead:
        'Короткий ответ: парсер цен для Битрикс — это отдельный сервис, который по расписанию собирает цены и наличие у конкурентов и на маркетплейсах, сопоставляет их с вашими товарами и передаёт результат в каталог 1С-Битрикс через REST API или файл обмена. Сам сайт при этом не нагружается, а цены меняются по вашим правилам, а не вслепую. Ниже — как это устроено и что важно продумать заранее.',
      sections: [
        {
          heading: 'Зачем магазину на Битрикс парсер цен',
          paragraphs: ['Ручной мониторинг цен не масштабируется: десяток конкурентов и тысяча товаров — это уже работа на целый день. Парсер решает несколько задач сразу:'],
          list: [
            'Мониторинг цен конкурентов и маркетплейсов (Ozon, Wildberries, 999.md и других площадок) по расписанию.',
            'Автоматическое обновление цен в каталоге по правилам: «на 2% ниже минимальной», «не ниже закупки + наценка».',
            'Импорт прайсов поставщиков — цены и остатки из Excel, CSV, XML или с сайта поставщика.',
            'Отчёты: где вы дороже рынка, какие товары пропали у конкурентов, как менялись цены за месяц.',
          ],
        },
        {
          heading: 'Как устроен парсер',
          paragraphs: [
            'Сбор данных работает отдельно от сайта — на сервере или в облаке. Для каждого источника пишется свой сборщик: где-то достаточно разобрать HTML, где-то данные берутся из API или JSON, который загружает страница, а для сайтов с защитой используется браузерная автоматизация с прокси и паузами между запросами.',
            'Собранные данные сначала попадают в собственную базу парсера: так сохраняется история цен, видно, когда источник перестал отвечать, и ошибочное значение не попадёт на сайт.',
          ],
        },
        {
          heading: 'Сопоставление товаров — самая важная часть',
          paragraphs: ['Цена бесполезна, если непонятно, к какому вашему товару она относится. Сопоставление строится по уровням:'],
          list: [
            'Точное совпадение по артикулу производителя, EAN/штрихкоду или коду модели.',
            'Нормализация названий: единицы измерения, объём, цвет, лишние слова в карточке.',
            'Похожие названия — с проверкой человеком: спорные пары попадают в очередь подтверждения в админке.',
            'Ручные привязки сохраняются и больше не требуют проверки.',
          ],
        },
        {
          heading: 'Как подключить к каталогу Битрикс',
          paragraphs: [
            'Есть два основных пути. Через REST API Битрикс или собственный модуль парсер обновляет цены и остатки точечно — только у изменившихся товаров. Через файл обмена (CommerceML или CSV) обновление идёт пакетом по расписанию, тем же путём, что и обмен с 1С.',
            'Если цены у вас ведутся в 1С, правильнее отдавать данные в 1С или в отдельный тип цены, а не перезаписывать то, что придёт при следующем обмене. Это решается на этапе ТЗ.',
          ],
        },
        {
          heading: 'Защита от ошибок',
          paragraphs: ['Автоматическое изменение цен без проверок — риск продать товар в убыток. Поэтому в парсер закладываются ограничения:'],
          list: [
            'Минимальная цена: закупка плюс наценка, ниже которой цена не опускается.',
            'Порог изменения: скачок больше чем на 20–30% не применяется автоматически, а уходит на проверку.',
            'Режим «только отчёт» на старте — сначала смотрите рекомендации, потом включаете автообновление.',
            'Уведомления в Telegram или на почту, если источник перестал отдавать данные или поменял вёрстку.',
          ],
        },
        {
          heading: 'Законность и нагрузка на чужие сайты',
          paragraphs: [
            'Собираются только публичные данные — цены и наличие, которые видит любой посетитель. Запросы идут с паузами и в разумном объёме, а если у площадки есть официальный API или выгрузка для продавцов, лучше использовать их. Персональные данные парсер не собирает.',
          ],
        },
        {
          heading: 'С чего начать',
          paragraphs: [
            'Составьте список конкурентов и площадок, выберите 50–100 ключевых товаров и решите, что делать с результатом: только отчёт или автоматическое обновление цен. Этого достаточно, чтобы оценить первую версию — с одного-двух источников и с отчётом, который можно расширять.',
          ],
        },
      ],
      faq: [
        {
          question: 'Можно ли парсить маркетплейсы?',
          answer: 'Публичные цены и наличие — да, с аккуратной нагрузкой. Для своих товаров на маркетплейсе лучше использовать официальный API продавца: он стабильнее парсинга.',
        },
        {
          question: 'Что будет, если конкурент поменяет сайт?',
          answer: 'Сборщик этого источника перестанет находить данные, и придёт уведомление. Остальные источники продолжат работать, а сборщик обновляется под новую вёрстку.',
        },
        {
          question: 'Подойдёт ли это для сайта не на Битрикс?',
          answer: 'Да. Сбор и сопоставление не зависят от CMS, меняется только выгрузка: WooCommerce, OpenCart, свой сайт, Google Sheets или Excel.',
        },
        {
          question: 'Как часто обновляются цены?',
          answer: 'Обычно от нескольких раз в день до раза в сутки — зависит от рынка и того, насколько часто меняются цены у конкурентов.',
        },
      ],
      seoTitle: 'Парсер цен конкурентов для Битрикс: мониторинг и автообновление цен',
      seoDescription:
        'Как сделать парсер цен для 1С-Битрикс: сбор цен конкурентов и маркетплейсов, сопоставление товаров, обновление каталога и защита от ошибок.',
      keywords: [
        'битрикс парсер цен',
        'парсер цен битрикс',
        'парсер цен конкурентов',
        'битрикс парсер прайсов',
        'мониторинг цен конкурентов',
        'программа парсер цен',
      ],
    },
    en: {
      lead:
        'Short answer: a price scraper for Bitrix is a separate service that collects competitor and marketplace prices and stock on a schedule, matches them to your products and passes the result to the 1C-Bitrix catalog through the REST API or an exchange file. The site itself carries no extra load, and prices change by your rules rather than blindly. Here is how it works and what to decide up front.',
      sections: [
        {
          heading: 'Why a Bitrix store needs a price scraper',
          paragraphs: ['Manual price checks do not scale: ten competitors and a thousand products is already a full day of work. A scraper covers several jobs at once:'],
          list: [
            'Scheduled monitoring of competitor and marketplace prices.',
            'Automatic catalog price updates by rules: “2% below the lowest”, “never below cost plus margin”.',
            'Supplier price-list import — prices and stock from Excel, CSV, XML or the supplier’s site.',
            'Reports: where you are above the market, what competitors ran out of, how prices moved over a month.',
          ],
        },
        {
          heading: 'How the scraper is built',
          paragraphs: [
            'Collection runs separately from the site, on a server or in the cloud. Each source gets its own collector: some only need HTML parsing, some expose an API or the JSON the page loads, and protected sites use browser automation with proxies and pauses between requests.',
            'Collected data first lands in the scraper’s own database, which keeps price history, shows when a source stopped responding, and stops a bad value from reaching the site.',
          ],
        },
        {
          heading: 'Product matching is the key part',
          paragraphs: ['A price is useless if you cannot tell which of your products it belongs to. Matching works in levels:'],
          list: [
            'Exact match by manufacturer SKU, EAN/barcode or model code.',
            'Name normalisation: units, volume, colour, extra words in listings.',
            'Similar names — with human review: uncertain pairs go to a confirmation queue in the admin panel.',
            'Manual links are remembered and never need checking again.',
          ],
        },
        {
          heading: 'Connecting to the Bitrix catalog',
          paragraphs: [
            'There are two main routes. Through the Bitrix REST API or a custom module, the scraper updates prices and stock precisely — only for products that changed. Through an exchange file (CommerceML or CSV), updates go in batches on a schedule, the same way as the 1C exchange.',
            'If prices are managed in 1C, data should go to 1C or a separate price type, not overwrite what the next exchange will bring. This is settled in the spec.',
          ],
        },
        {
          heading: 'Safeguards against bad data',
          paragraphs: ['Changing prices automatically with no checks risks selling at a loss, so the scraper has limits built in:'],
          list: [
            'A floor price: cost plus margin, below which a price never goes.',
            'A change threshold: a jump of more than 20–30% is not applied automatically but sent for review.',
            'A report-only mode at the start — review recommendations first, then switch on auto-updates.',
            'Telegram or email alerts when a source stops returning data or changes its layout.',
          ],
        },
        {
          heading: 'Legality and load on other sites',
          paragraphs: [
            'Only public data is collected — prices and stock any visitor can see. Requests are paced and kept to a reasonable volume, and where a platform offers an official API or seller export, that is the better option. The scraper collects no personal data.',
          ],
        },
        {
          heading: 'Where to start',
          paragraphs: [
            'List the competitors and platforms, pick 50–100 key products and decide what to do with the result: a report only, or automatic price updates. That is enough to estimate a first version — one or two sources and a report that can grow.',
          ],
        },
      ],
      faq: [
        {
          question: 'Can marketplaces be scraped?',
          answer: 'Public prices and stock — yes, with careful load. For your own products on a marketplace, the official seller API is more reliable than scraping.',
        },
        {
          question: 'What happens if a competitor redesigns their site?',
          answer: 'That source’s collector stops finding data and you get an alert. Other sources keep working, and the collector is updated for the new layout.',
        },
        {
          question: 'Does this work for sites not on Bitrix?',
          answer: 'Yes. Collection and matching do not depend on the CMS; only the export changes: WooCommerce, OpenCart, a custom site, Google Sheets or Excel.',
        },
        {
          question: 'How often are prices updated?',
          answer: 'Usually from several times a day to once a day, depending on the market and how often competitors change their prices.',
        },
      ],
      seoTitle: 'Competitor price scraper for Bitrix: monitoring and automatic repricing',
      seoDescription:
        'Building a price scraper for 1C-Bitrix: collecting competitor and marketplace prices, matching products, updating the catalog and guarding against errors.',
      keywords: [
        'bitrix price scraper',
        'competitor price scraper',
        'price monitoring',
        'web scraping tools for price monitoring',
        'automatic repricing',
      ],
    },
  },
  'online-store-development-cost': {
    ru: {
      lead:
        'Короткий ответ: стоимость интернет-магазина зависит от каталога, способов оплаты и доставки, интеграций и того, как магазин должен продвигаться в поиске. Витрина на сотню товаров и магазин с оптовыми ценами, обменом с 1С и выгрузкой на маркетплейсы — разные по объёму проекты. Ниже разберём, из чего складывается цена и что можно отложить на потом.',
      sections: [
        {
          heading: 'Из чего складывается стоимость',
          paragraphs: ['Интернет-магазин — это не одна страница, а набор модулей. Каждый добавляет работы:'],
          list: [
            'Каталог: количество товаров, фильтры и фасеты, варианты (размеры, цвета), поиск.',
            'Корзина и оформление заказа: регистрация или покупка без неё, промокоды, минимальная сумма.',
            'Оплата: эквайринг банка, платёжные сервисы, оплата при получении, счета для юрлиц.',
            'Доставка: расчёт стоимости, пункты выдачи, службы доставки, самовывоз.',
            'Личный кабинет покупателя: история заказов, статусы, повторный заказ, оптовые цены.',
            'Админ-панель: товары, заказы, клиенты, акции, отчёты.',
            'Интеграции: 1С или складской учёт, CRM, маркетплейсы, рассылки.',
          ],
        },
        {
          heading: 'Готовая платформа, CMS или разработка на заказ',
          paragraphs: [
            'Конструкторы магазинов и готовые CMS подходят, когда товаров немного, а процесс продаж стандартный: быстро запуститься и проверить спрос. Ограничения начинаются с нестандартных цен, сложной доставки, обмена с учётом и высокой нагрузки.',
            'Магазин на заказ строится под ваш процесс: оптовые и розничные цены, свои правила скидок, глубокая интеграция с 1С и маркетплейсами, быстрая загрузка страниц для SEO. Код и данные принадлежат вам, а развивать магазин можно без ограничений платформы.',
          ],
        },
        {
          heading: 'SEO и скорость — часть стоимости, а не опция',
          paragraphs: [
            'Большая часть покупателей приходит из поиска. Чтобы каталог индексировался, страницы должны отдаваться поисковикам готовым HTML, у каждой категории и товара должны быть свои заголовки, описания и микроразметка, а сайт должен быстро открываться на телефоне. Если заложить это сразу, не придётся переделывать магазин после запуска.',
          ],
        },
        {
          heading: 'Что можно отложить на вторую очередь',
          paragraphs: ['Первая версия должна продавать. Всё, что не мешает этому, можно добавить позже:'],
          list: [
            'Программа лояльности и бонусы.',
            'Сложные рекомендации и подборки «с этим покупают».',
            'Мобильное приложение — на старте часто хватает адаптивного сайта или PWA.',
            'Выгрузка на все маркетплейсы сразу — начните с одного.',
          ],
        },
        {
          heading: 'Как получить точную оценку',
          paragraphs: [
            'Опишите, сколько товаров и как они устроены, какие способы оплаты и доставки нужны, с какими системами магазин должен обмениваться данными. По такому описанию можно предложить объём первой версии и оценку стоимости по этапам — без лишних функций.',
          ],
        },
      ],
      faq: [
        {
          question: 'Можно ли перенести магазин с WordPress или другой платформы?',
          answer: 'Да. Товары, категории, клиенты и заказы переносятся, а старые адреса страниц настраиваются с редиректами, чтобы не потерять позиции в поиске.',
        },
        {
          question: 'Нужна ли интеграция с 1С с первого дня?',
          answer: 'Если товаров много и остатки часто меняются — да, иначе их придётся обновлять вручную. Для небольшого каталога обмен можно подключить второй очередью.',
        },
        {
          question: 'Сколько стоит интернет-магазин?',
          answer: 'Зависит от ТЗ: размера каталога, способов оплаты и доставки, интеграций и требований к SEO. После разбора задачи вы получите объём первой версии и оценку по этапам.',
        },
      ],
      seoTitle: 'Сколько стоит разработка интернет-магазина: из чего складывается цена',
      seoDescription:
        'Стоимость разработки интернет-магазина: каталог, оплата, доставка, 1С и маркетплейсы, SEO. Платформа или заказ и что отложить на потом.',
      keywords: ['сколько стоит интернет-магазин', 'разработка интернет-магазина', 'стоимость интернет-магазина', 'интернет-магазин на заказ', 'интернет-магазин с 1С'],
    },
    en: {
      lead:
        'Short answer: the cost of an online store depends on the catalog, payment and delivery options, integrations and how the store should rank in search. A storefront with a hundred products and a store with wholesale prices, accounting sync and marketplace feeds are projects of very different size. Below is what the price is made of and what can wait.',
      sections: [
        {
          heading: 'What the cost is made of',
          paragraphs: ['An online store is not one page but a set of modules. Each adds work:'],
          list: [
            'Catalog: number of products, filters and facets, variants (sizes, colors), search.',
            'Cart and checkout: sign-up or guest checkout, promo codes, minimum order.',
            'Payments: bank acquiring, payment services, cash on delivery, invoices for companies.',
            'Delivery: shipping cost calculation, pickup points, carriers, in-store pickup.',
            'Customer account: order history, statuses, reorder, wholesale prices.',
            'Admin panel: products, orders, customers, promotions, reports.',
            'Integrations: accounting or inventory, CRM, marketplaces, newsletters.',
          ],
        },
        {
          heading: 'Hosted platform, CMS or custom development',
          paragraphs: [
            'Store builders and ready-made CMSs work when the catalog is small and the sales process is standard: launch fast and test demand. Limits appear with non-standard pricing, complex delivery, accounting sync and heavy load.',
            'A custom store follows your process: wholesale and retail prices, your own discount rules, deep accounting and marketplace integration, fast pages for SEO. The code and data are yours, and the store can grow without platform limits.',
          ],
        },
        {
          heading: 'SEO and speed are part of the cost, not an option',
          paragraphs: [
            'Most buyers come from search. For the catalog to be indexed, pages must reach search engines as ready HTML, every category and product needs its own titles, descriptions and structured data, and the site must load fast on a phone. Building this in from the start saves a rebuild after launch.',
          ],
        },
        {
          heading: 'What can wait for the second stage',
          paragraphs: ['The first version has to sell. Everything that does not block that can come later:'],
          list: [
            'Loyalty programs and bonuses.',
            'Advanced recommendations and “frequently bought together”.',
            'A mobile app — a responsive site or PWA is often enough at the start.',
            'Feeds to every marketplace at once — start with one.',
          ],
        },
        {
          heading: 'How to get an accurate estimate',
          paragraphs: [
            'Describe how many products you have and how they are structured, which payment and delivery options you need, and which systems the store must exchange data with. From that, you get the scope of a first version and an estimate per stage — without unnecessary features.',
          ],
        },
      ],
      faq: [
        {
          question: 'Can a store be moved from WordPress or another platform?',
          answer: 'Yes. Products, categories, customers and orders are migrated, and old URLs get redirects so search rankings are not lost.',
        },
        {
          question: 'Is accounting integration needed from day one?',
          answer: 'If the catalog is large and stock changes often — yes, otherwise it has to be updated by hand. For a small catalog, sync can come in the second stage.',
        },
        {
          question: 'How much does an online store cost?',
          answer: 'It depends on the spec: catalog size, payment and delivery options, integrations and SEO requirements. After reviewing the task you get a first-version scope and an estimate per stage.',
        },
      ],
      seoTitle: 'How much does online store development cost: what drives the price',
      seoDescription:
        'Online store development cost: catalog, payments, delivery, accounting and marketplace sync, SEO. Platform vs custom and what can wait.',
      keywords: ['online store development cost', 'ecommerce website cost', 'custom online store', 'build an online store', 'ecommerce development'],
    },
  },
  'how-to-write-technical-specification': {
    ru: {
      lead:
        'Техническое задание — это не толстый документ «для галочки», а договорённость о том, что должно получиться. Хорошее ТЗ даёт точную оценку, защищает от бесконечных доработок и помогает принять работу. Ниже — структура, которую можно заполнить самостоятельно, даже без технического опыта.',
      sections: [
        {
          heading: 'Зачем нужно ТЗ',
          paragraphs: [
            'Без описания задачи разработчик оценивает «на глаз», а заказчик держит детали в голове. Итог — расхождение ожиданий, споры о том, что входит в работу, и переделки. ТЗ фиксирует, что делаем, для кого и как поймём, что всё готово.',
          ],
        },
        {
          heading: 'Структура ТЗ',
          paragraphs: ['Этих разделов достаточно для большинства сайтов, сервисов и ботов:'],
          list: [
            'Цель проекта: какую задачу бизнеса он решает и как измерить успех.',
            'Пользователи и роли: клиенты, менеджеры, администраторы — кто что может делать.',
            'Ключевые сценарии: путь пользователя от входа до результата, по шагам.',
            'Список страниц или экранов с кратким описанием содержимого.',
            'Интеграции: CRM, 1С, оплата, доставка, мессенджеры, внешние API.',
            'Нефункциональные требования: нагрузка, скорость, SEO, языки, безопасность.',
            'Критерии приёмки: что проверяем, чтобы считать этап выполненным.',
          ],
        },
        {
          heading: 'Как описывать функции, чтобы их поняли одинаково',
          paragraphs: [
            'Пишите сценариями, а не общими словами. Вместо «удобный личный кабинет» — «клиент видит список своих заказов со статусами, может скачать счёт и повторить заказ в один клик». Добавьте примеры, ссылки на сайты, которые нравятся, и скриншоты текущего процесса — это экономит часы обсуждений.',
          ],
        },
        {
          heading: 'Частые ошибки',
          paragraphs: [],
          list: [
            'Описывать технологии вместо задач: выбор стека лучше оставить разработчику.',
            'Пытаться описать всё и сразу вместо первой версии.',
            'Не указывать, кто будет наполнять сайт и управлять контентом.',
            'Забывать про права на код, доступы и сопровождение после запуска.',
          ],
        },
        {
          heading: 'Если ТЗ пока нет',
          paragraphs: [
            'Это нормально. Достаточно описать идею, пользователей и главный сценарий — остальное можно составить вместе на этапе анализа. В результате у вас будет документ, по которому работу можно оценить, разбить на этапы и принять.',
          ],
        },
      ],
      faq: [
        {
          question: 'Кто должен писать ТЗ — заказчик или разработчик?',
          answer: 'Лучше вместе: заказчик знает бизнес-процесс, разработчик — как превратить его в требования. Обычно заказчик даёт описание задачи, а техническая часть дописывается на этапе анализа.',
        },
        {
          question: 'Можно ли менять ТЗ в процессе?',
          answer: 'Да, но через согласование: изменение фиксируется, и становится понятно, как оно влияет на объём работ. Так проект остаётся управляемым.',
        },
        {
          question: 'Насколько подробным должно быть ТЗ?',
          answer: 'Настолько, чтобы два разных человека поняли его одинаково. Для первой версии достаточно ключевых сценариев, ролей и интеграций.',
        },
      ],
      seoTitle: 'Как составить техническое задание на разработку сайта: структура ТЗ',
      seoDescription:
        'Как написать ТЗ на разработку сайта, сервиса или бота: структура, примеры формулировок, частые ошибки и что делать, если ТЗ ещё нет.',
      keywords: ['как составить техническое задание', 'тз на разработку сайта', 'техническое задание пример', 'как написать тз', 'тз на веб-сервис'],
    },
    en: {
      lead:
        'A technical specification is not a thick document for the sake of it, but an agreement on what should be built. A good spec gives an accurate estimate, prevents endless rework and makes acceptance simple. Below is a structure you can fill in yourself, even without a technical background.',
      sections: [
        {
          heading: 'Why you need a spec',
          paragraphs: [
            'Without a written task the developer estimates by eye and the client keeps details in their head. The result is mismatched expectations, arguments over scope and rework. A spec records what is built, for whom, and how you know it is done.',
          ],
        },
        {
          heading: 'Spec structure',
          paragraphs: ['These sections cover most websites, services and bots:'],
          list: [
            'Project goal: which business problem it solves and how success is measured.',
            'Users and roles: customers, managers, admins — who can do what.',
            'Key flows: the user’s path from entry to result, step by step.',
            'List of pages or screens with a short description of each.',
            'Integrations: CRM, accounting, payments, delivery, messengers, external APIs.',
            'Non-functional requirements: load, speed, SEO, languages, security.',
            'Acceptance criteria: what is checked to consider a stage complete.',
          ],
        },
        {
          heading: 'How to describe features so everyone reads them the same way',
          paragraphs: [
            'Write flows, not general words. Instead of “a convenient customer account” — “the customer sees a list of their orders with statuses, can download an invoice and reorder in one click”. Add examples, links to sites you like and screenshots of the current process — it saves hours of discussion.',
          ],
        },
        {
          heading: 'Common mistakes',
          paragraphs: [],
          list: [
            'Describing technologies instead of tasks: the stack is better left to the developer.',
            'Trying to describe everything at once instead of a first version.',
            'Not saying who will fill the site with content and manage it.',
            'Forgetting about code ownership, access and support after launch.',
          ],
        },
        {
          heading: 'If you do not have a spec yet',
          paragraphs: [
            'That is fine. Describe the idea, the users and the main flow — the rest can be written together during analysis. You end up with a document the work can be estimated, split into stages and accepted against.',
          ],
        },
      ],
      faq: [
        {
          question: 'Who should write the spec — the client or the developer?',
          answer: 'Ideally together: the client knows the business process, the developer knows how to turn it into requirements. Usually the client describes the task and the technical part is added during analysis.',
        },
        {
          question: 'Can the spec change along the way?',
          answer: 'Yes, through agreement: the change is recorded and its effect on scope becomes clear. That keeps the project manageable.',
        },
        {
          question: 'How detailed should a spec be?',
          answer: 'Detailed enough that two different people read it the same way. For a first version, key flows, roles and integrations are enough.',
        },
      ],
      seoTitle: 'How to write a technical specification for website development',
      seoDescription:
        'How to write a spec for a website, web service or bot: structure, example wording, common mistakes and what to do if you have no spec yet.',
      keywords: ['how to write a technical specification', 'website development spec', 'software requirements template', 'project specification example'],
    },
  },
  'how-to-choose-developer': {
    ru: {
      lead:
        'От выбора исполнителя зависит не только результат, но и то, сможете ли вы развивать проект дальше. Ниже — чек-лист, который помогает сравнить фрилансеров и студии по делу, а не по красивому портфолио, и избежать типичных проблем после запуска.',
      sections: [
        {
          heading: 'Фрилансер, студия или свой штат',
          paragraphs: [
            'Фрилансер подходит для небольших и понятных задач. Студия или небольшая команда — когда нужны дизайн, бэкенд, фронтенд и сопровождение в одних руках. Свой штат оправдан, когда продукт — основа бизнеса и развивается постоянно. Часто разумно начать с внешней команды, а штат собирать после того, как продукт подтвердил спрос.',
          ],
        },
        {
          heading: 'Что проверить до начала работы',
          paragraphs: [],
          list: [
            'Похожие проекты: не просто скриншоты, а задача, решение и результат.',
            'Живые ссылки на работающие сайты и сервисы.',
            'Как исполнитель задаёт вопросы: хороший разработчик сначала разбирается в задаче, а не сразу называет цену.',
            'Предлагает ли первую версию и этапы вместо «сделаем всё сразу».',
            'Как устроены сопровождение и исправление ошибок после запуска.',
          ],
        },
        {
          heading: 'Признаки, которые должны насторожить',
          paragraphs: [],
          list: [
            'Оценка без вопросов о задаче.',
            'Отказ передавать исходный код и доступы.',
            'Сайт или сервис размещается только на аккаунтах исполнителя.',
            'Нет промежуточных демо — результат обещают показать только в конце.',
          ],
        },
        {
          heading: 'Что закрепить в договоре',
          paragraphs: [
            'Этапы с понятными результатами и критериями приёмки, права на код и дизайн, передачу доступов к домену, хостингу и репозиторию, условия гарантийных исправлений и поддержки. Это защищает вложения и позволяет при необходимости сменить подрядчика без потерь.',
          ],
        },
        {
          heading: 'Как начать с минимальным риском',
          paragraphs: [
            'Начните с небольшого этапа: анализ задачи и прототип, аудит существующего проекта или первая версия с одним ключевым сценарием. Так вы увидите, как исполнитель работает и общается, прежде чем вкладываться в весь проект.',
          ],
        },
      ],
      faq: [
        {
          question: 'Почему у разных исполнителей такая разная оценка?',
          answer: 'Они по-разному понимают задачу и закладывают разное качество: тесты, архитектуру, SEO, сопровождение. Сравнивайте не итоговую сумму, а что именно в неё входит.',
        },
        {
          question: 'Кому должны принадлежать код и аккаунты?',
          answer: 'Заказчику. Домен, хостинг, репозиторий и сторонние сервисы лучше регистрировать на вас, а исполнителю выдавать доступ.',
        },
        {
          question: 'Можно ли передать проект другому разработчику?',
          answer: 'Да, если есть исходный код, доступы и понятная архитектура. Новый исполнитель обычно начинает с аудита, чтобы оценить состояние проекта.',
        },
      ],
      seoTitle: 'Как выбрать разработчика сайта или приложения: чек-лист',
      seoDescription:
        'Как выбрать разработчика или студию: фрилансер или команда, что проверить, тревожные признаки и что закрепить в договоре.',
      keywords: ['как выбрать разработчика', 'выбор подрядчика на разработку', 'как выбрать студию разработки', 'заказать разработку сайта', 'чек-лист выбора разработчика'],
    },
    en: {
      lead:
        'The choice of developer affects not only the result but whether you can keep growing the project afterwards. Below is a checklist that helps compare freelancers and agencies on substance rather than a pretty portfolio, and avoid typical problems after launch.',
      sections: [
        {
          heading: 'Freelancer, agency or in-house team',
          paragraphs: [
            'A freelancer fits small, well-defined tasks. An agency or small team fits when you need design, backend, frontend and support in one place. An in-house team makes sense when the product is the core of the business and evolves constantly. It is often wise to start with an external team and hire once the product has proven demand.',
          ],
        },
        {
          heading: 'What to check before work starts',
          paragraphs: [],
          list: [
            'Similar projects: not just screenshots, but the task, the solution and the result.',
            'Live links to working sites and services.',
            'How they ask questions: a good developer first understands the task instead of quoting right away.',
            'Whether they propose a first version and stages instead of “we will build everything at once”.',
            'How support and bug fixes work after launch.',
          ],
        },
        {
          heading: 'Red flags',
          paragraphs: [],
          list: [
            'An estimate with no questions about the task.',
            'Refusal to hand over source code and access.',
            'The site or service is hosted only on the developer’s accounts.',
            'No interim demos — the result is promised only at the end.',
          ],
        },
        {
          heading: 'What to lock in the contract',
          paragraphs: [
            'Stages with clear results and acceptance criteria, rights to code and design, handover of domain, hosting and repository access, warranty fixes and support terms. This protects the investment and lets you switch contractors without losses if needed.',
          ],
        },
        {
          heading: 'How to start with minimal risk',
          paragraphs: [
            'Start with a small stage: task analysis and a prototype, an audit of the existing project or a first version with one key flow. You see how the developer works and communicates before investing in the whole project.',
          ],
        },
      ],
      faq: [
        {
          question: 'Why do estimates from different developers differ so much?',
          answer: 'They understand the task differently and build in different quality: tests, architecture, SEO, support. Compare not the total but what exactly it includes.',
        },
        {
          question: 'Who should own the code and accounts?',
          answer: 'The client. Domain, hosting, repository and third-party services are best registered to you, with access granted to the developer.',
        },
        {
          question: 'Can the project be handed to another developer?',
          answer: 'Yes, if there is source code, access and a clear architecture. A new developer usually starts with an audit to assess the project’s state.',
        },
      ],
      seoTitle: 'How to choose a website or app developer: a checklist',
      seoDescription:
        'How to choose a developer or agency: freelancer vs team, what to check, red flags and what to lock in the contract.',
      keywords: ['how to choose a developer', 'hire a web developer', 'choose a software agency', 'developer checklist', 'outsourcing development'],
    },
  },
  '1c-website-marketplace-integration': {
    ru: {
      lead:
        'Когда заказы приходят с сайта и маркетплейсов, а учёт ведётся в 1С, ручной перенос данных быстро становится узким местом: остатки расходятся, цены отстают, заказы теряются. Ниже — какие данные стоит синхронизировать, какими способами и как сделать обмен надёжным.',
      sections: [
        {
          heading: 'Какие данные синхронизировать',
          paragraphs: [],
          list: [
            'Товары и характеристики: из 1С на сайт и маркетплейсы.',
            'Остатки по складам: чтобы не продавать то, чего нет.',
            'Цены: розничные, оптовые, акционные — по правилам для каждой площадки.',
            'Заказы: с сайта и маркетплейсов в 1С, обратно — статусы и отгрузки.',
            'Клиенты и оплаты: для сверки и отчётности.',
          ],
        },
        {
          heading: 'Способы обмена',
          paragraphs: [
            'Стандартный обмен через выгрузку файлов подходит для простых случаев, но часто работает по расписанию и плохо переносит ошибки. Обмен через API или HTTP-сервисы 1С быстрее и гибче. Для нескольких систем сразу — сайта, CRM и нескольких маркетплейсов — надёжнее промежуточный сервис интеграции, который принимает данные, проверяет их и раскладывает по нужным системам.',
          ],
        },
        {
          heading: 'Почему остатки и заказы расходятся',
          paragraphs: [],
          list: [
            'Обмен идёт раз в несколько часов, а продажи — постоянно.',
            'При сбое одной системы данные теряются, а не дожидаются повтора.',
            'У товаров разные идентификаторы в 1С, на сайте и на маркетплейсах.',
            'Нет журнала: непонятно, что и когда не синхронизировалось.',
          ],
        },
        {
          heading: 'Как сделать обмен надёжным',
          paragraphs: [
            'Обмен строится на очередях с повторными попытками: если 1С или маркетплейс недоступны, данные ждут и уходят позже. У каждого товара — сопоставление артикулов между системами. Все операции пишутся в журнал, а при остановке обмена приходит уведомление в Telegram. Так ошибки видны сразу, а не в конце месяца при сверке.',
          ],
        },
        {
          heading: 'С чего начать',
          paragraphs: [
            'Опишите, какие системы используются, откуда и куда сейчас вручную переносятся данные и где чаще всего возникают ошибки. Начать стоит с самого болезненного потока — обычно это остатки или заказы с маркетплейсов, — а остальные подключать следующими этапами.',
          ],
        },
      ],
      faq: [
        {
          question: 'Подходит ли интеграция для любой конфигурации 1С?',
          answer: 'Для типовых конфигураций (УТ, КА, Розница, УНФ) обмен настраивается проще. Для доработанных сначала разбирается структура данных, но интеграция возможна почти всегда.',
        },
        {
          question: 'Можно ли подключить несколько маркетплейсов сразу?',
          answer: 'Да. Ozon, Wildberries, Яндекс Маркет и другие подключаются к одному сервису интеграции, а правила цен и остатков задаются для каждой площадки отдельно.',
        },
        {
          question: 'Что будет, если 1С временно недоступна?',
          answer: 'При обмене через очередь данные не теряются: заказы и изменения сохраняются и отправляются, как только 1С снова доступна.',
        },
      ],
      seoTitle: 'Интеграция 1С с сайтом и маркетплейсами: обмен без ошибок',
      seoDescription:
        'Как интегрировать 1С с сайтом, Ozon и Wildberries: какие данные синхронизировать, способы обмена, почему расходятся остатки и как это исправить.',
      keywords: ['интеграция 1с с сайтом', 'интеграция 1с с маркетплейсами', 'обмен 1с с ozon', 'интеграция 1с wildberries', 'синхронизация остатков 1с'],
    },
    en: {
      lead:
        'When orders come from a website and marketplaces while accounting runs in 1C, copying data by hand quickly becomes a bottleneck: stock drifts, prices lag behind, orders get lost. Below is which data to sync, how, and how to make the exchange reliable.',
      sections: [
        {
          heading: 'Which data to sync',
          paragraphs: [],
          list: [
            'Products and attributes: from accounting to the website and marketplaces.',
            'Stock per warehouse: so you never sell what you do not have.',
            'Prices: retail, wholesale and promo — with rules per channel.',
            'Orders: from the website and marketplaces into accounting, and statuses and shipments back.',
            'Customers and payments: for reconciliation and reporting.',
          ],
        },
        {
          heading: 'Ways to exchange data',
          paragraphs: [
            'Standard file-based exchange fits simple cases, but it often runs on a schedule and handles errors poorly. Exchange through APIs or 1C HTTP services is faster and more flexible. For several systems at once — website, CRM and multiple marketplaces — an intermediate integration service is more reliable: it receives data, validates it and routes it to the right systems.',
          ],
        },
        {
          heading: 'Why stock and orders drift apart',
          paragraphs: [],
          list: [
            'Sync runs every few hours while sales happen constantly.',
            'When one system fails, data is lost instead of waiting for a retry.',
            'Products have different IDs in accounting, on the website and on marketplaces.',
            'There is no log: it is unclear what failed to sync and when.',
          ],
        },
        {
          heading: 'How to make the exchange reliable',
          paragraphs: [
            'The exchange is built on queues with retries: if accounting or a marketplace is down, data waits and goes later. Every product has a SKU mapping across systems. All operations are logged, and a Telegram alert fires when the exchange stops. Errors become visible immediately, not at month-end reconciliation.',
          ],
        },
        {
          heading: 'Where to start',
          paragraphs: [
            'Describe which systems you use, where data is copied by hand today and where errors occur most often. Start with the most painful flow — usually stock or marketplace orders — and connect the rest in later stages.',
          ],
        },
      ],
      faq: [
        {
          question: 'Does integration work with any 1C configuration?',
          answer: 'Standard configurations are simpler to connect. Customized ones need a look at the data structure first, but integration is almost always possible.',
        },
        {
          question: 'Can several marketplaces be connected at once?',
          answer: 'Yes. Ozon, Wildberries, Amazon and others connect to one integration service, with price and stock rules set separately for each channel.',
        },
        {
          question: 'What happens if accounting is temporarily unavailable?',
          answer: 'With queue-based exchange nothing is lost: orders and changes are stored and sent as soon as the system is back.',
        },
      ],
      seoTitle: 'Integrating 1C with your website and marketplaces without errors',
      seoDescription:
        'How to integrate 1C accounting with your website, Ozon and Wildberries: which data to sync, exchange methods, why stock drifts and how to fix it.',
      keywords: ['1c website integration', '1c marketplace integration', 'inventory sync', 'ozon integration', 'wildberries integration'],
    },
  },
  'telegram-bot-development-cost': {
    ru: {
      lead:
        'Короткий ответ: стоимость Telegram-бота зависит от того, что он должен делать. Бот, который отвечает на пять вопросов кнопками, и бот, который принимает оплату, ведёт базу клиентов и синхронизируется с CRM, — это разные проекты. Ниже разберём, из чего складывается цена, чтобы вы могли заранее понять, какой бот нужен именно вам.',
      sections: [
        {
          heading: 'Что влияет на стоимость бота',
          paragraphs: [
            'Цена складывается не из «одного бота», а из конкретных функций. Чем больше сценариев, ролей и внешних систем, тем больше работы. Вот основные факторы:',
          ],
          list: [
            'Количество сценариев: меню и ответы на вопросы — это одно, запись, заказ, анкета, оплата и возвраты — другое.',
            'Приём оплаты: Telegram Stars, ЮKassa или эквайринг банка, чеки, статусы платежей.',
            'Админ-панель: нужно ли владельцу менять тексты, товары и расписание без программиста.',
            'Интеграции: CRM, 1С, Google Таблицы, сайт, склад, служба доставки.',
            'Рассылки и уведомления: напоминания о записи, статусы заказа, сегменты аудитории.',
            'ИИ: ответы по вашей базе знаний на нейросети (OpenAI, Claude, YandexGPT).',
            'Mini App: полноценный интерфейс с каталогом и корзиной внутри Telegram вместо кнопок.',
          ],
        },
        {
          heading: 'Три типичных уровня ботов',
          paragraphs: [
            'Простой бот-визитка или FAQ. Отвечает на частые вопросы, показывает контакты, прайс и принимает заявку, которую пересылает менеджеру. Такой бот делается быстрее всего и подходит, чтобы разгрузить поддержку.',
            'Бот для продаж или записи. Каталог, корзина, выбор времени, оплата, напоминания и база клиентов. Здесь почти всегда нужна админ-панель и хотя бы одна интеграция — например, с Google Таблицами или CRM.',
            'Бот как часть системы. Связан с сайтом, 1С, складом и CRM, работает с ИИ-ассистентом или Mini App, обслуживает несколько ролей: клиентов, менеджеров, курьеров. По сути это уже полноценный веб-сервис, у которого одна из «витрин» — Telegram.',
          ],
        },
        {
          heading: 'Конструктор ботов или разработка на заказ',
          paragraphs: [
            'Конструкторы ботов хороши для простых сценариев: их можно собрать самостоятельно за вечер, а платите вы ежемесячно. Ограничения начинаются, когда нужна нестандартная логика, своя база данных, интеграция с вашей CRM или 1С, или когда растёт количество пользователей и стоимость тарифа.',
            'Бот на заказ принадлежит вам целиком: исходный код, база клиентов и сервер. Его можно развивать без ограничений платформы и переносить к другому подрядчику. Если бот — важный канал продаж, это обычно выгоднее на длинной дистанции.',
          ],
        },
        {
          heading: 'Как сэкономить и не потерять в качестве',
          paragraphs: ['Самый надёжный способ — начать с минимальной версии, которая уже приносит пользу, и добавлять функции по мере того, как видно, что ими пользуются.'],
          list: [
            'Опишите 2–3 главных сценария, ради которых нужен бот, и начните с них.',
            'Используйте готовые сервисы там, где это не мешает: Google Таблицы вместо своей админки на старте, готовый платёжный провайдер.',
            'Сразу закладывайте хранение данных у себя, чтобы потом не переносить базу клиентов.',
            'Договоритесь о передаче исходного кода и доступов — это защищает вложения.',
          ],
        },
        {
          heading: 'Как получить точную оценку',
          paragraphs: [
            'Точную цену назвать можно только после разбора задачи: какие сценарии, кто пользователи, с чем нужно интегрироваться. Подготовьте короткое описание — что должен делать бот и как сейчас устроен процесс, — и по нему можно предложить объём первой версии и оценку стоимости по этапам.',
          ],
        },
      ],
      faq: [
        {
          question: 'Можно ли принимать оплату прямо в Telegram-боте?',
          answer: 'Да. Telegram поддерживает оплату через Stars и платёжных провайдеров, например ЮKassa. Клиент платит, не выходя из мессенджера, а бот получает подтверждение и меняет статус заказа.',
        },
        {
          question: 'Кому будет принадлежать бот и база клиентов?',
          answer: 'При разработке на заказ — вам: передаются исходный код, доступ к серверу и база данных. В конструкторах данные хранятся у платформы и зависят от её тарифов.',
        },
        {
          question: 'Можно ли подключить к боту нейросеть?',
          answer: 'Да. Бот может отвечать на вопросы по вашим документам, прайсу и регламентам с помощью OpenAI, Claude или YandexGPT, а сложные обращения передавать менеджеру.',
        },
      ],
      seoTitle: 'Сколько стоит разработать Telegram-бота: из чего складывается цена',
      seoDescription:
        'Стоимость разработки Telegram-бота: что влияет на цену, уровни ботов, конструктор или заказ, как сэкономить и получить точную оценку.',
      keywords: [
        'сколько стоит телеграм бот',
        'стоимость разработки telegram бота',
        'разработка телеграм бота цена',
        'заказать телеграм бота',
        'телеграм бот для бизнеса',
        'бот с оплатой в telegram',
      ],
    },
    en: {
      lead:
        'The short answer: the cost of a Telegram bot depends on what it has to do. A bot that answers five questions with buttons and a bot that takes payments, keeps a customer base and syncs with a CRM are different projects. Below is what the price is made of, so you can tell in advance which bot you actually need.',
      sections: [
        {
          heading: 'What drives the cost of a bot',
          paragraphs: [
            'The price is not for "a bot" but for specific features. The more flows, roles and external systems, the more work. The main factors:',
          ],
          list: [
            'Number of flows: a menu and FAQ is one thing; booking, ordering, forms, payments and refunds are another.',
            'Payments: Telegram Stars, Stripe or a bank acquirer, receipts, payment statuses.',
            'Admin panel: whether the owner needs to edit texts, products and schedules without a developer.',
            'Integrations: CRM, accounting system, Google Sheets, website, warehouse, delivery service.',
            'Broadcasts and notifications: booking reminders, order statuses, audience segments.',
            'AI: answers based on your knowledge base using OpenAI, Claude or other models.',
            'Mini App: a full interface with a catalog and cart inside Telegram instead of buttons.',
          ],
        },
        {
          heading: 'Three typical levels of bots',
          paragraphs: [
            'A simple business-card or FAQ bot. Answers common questions, shows contacts and prices, and forwards requests to a manager. The quickest kind to build and a good way to take load off support.',
            'A sales or booking bot. Catalog, cart, time slots, payments, reminders and a customer base. This almost always needs an admin panel and at least one integration, such as Google Sheets or a CRM.',
            'A bot as part of a system. Connected to your website, accounting, warehouse and CRM, working with an AI assistant or a Mini App, serving several roles: customers, managers, couriers. In effect it is a full web service with Telegram as one of its storefronts.',
          ],
        },
        {
          heading: 'Bot builder or custom development',
          paragraphs: [
            'Bot builders are fine for simple flows: you can assemble one yourself in an evening and pay monthly. The limits show up when you need custom logic, your own database, an integration with your CRM, or when the user count — and the plan price — grows.',
            'A custom bot belongs entirely to you: source code, customer base and server. It can grow without platform limits and move to another contractor. If the bot is an important sales channel, that usually pays off in the long run.',
          ],
        },
        {
          heading: 'How to save money without losing quality',
          paragraphs: ['The safest way is to start with a minimal version that is already useful and add features as you see people using them.'],
          list: [
            'Describe the 2–3 main flows the bot is for and start with those.',
            'Use ready-made services where they do not get in the way: Google Sheets instead of a custom admin at first, an existing payment provider.',
            'Keep the data on your side from day one so you never have to migrate the customer base.',
            'Agree on handing over the source code and access — it protects your investment.',
          ],
        },
        {
          heading: 'How to get an accurate estimate',
          paragraphs: [
            'An exact price can only be given after looking at the task: which flows, who the users are, what to integrate with. Prepare a short description — what the bot should do and how the process works today — and from that you get a scope for the first version and a cost estimate per stage.',
          ],
        },
      ],
      faq: [
        {
          question: 'Can a Telegram bot take payments?',
          answer: 'Yes. Telegram supports payments via Stars and payment providers. The customer pays without leaving the messenger, and the bot receives the confirmation and updates the order status.',
        },
        {
          question: 'Who owns the bot and the customer base?',
          answer: 'With custom development, you do: you receive the source code, server access and the database. With builders, the data lives on the platform and depends on its plans.',
        },
        {
          question: 'Can a bot be connected to an AI model?',
          answer: 'Yes. The bot can answer questions based on your documents, price list and policies using OpenAI, Claude or other models, and hand complex cases over to a manager.',
        },
      ],
      seoTitle: 'How much does a Telegram bot cost? What drives the price',
      seoDescription:
        'Telegram bot development cost: what affects the price, levels of bots, builder vs custom, how to save money and get an accurate estimate.',
      keywords: [
        'telegram bot development cost',
        'how much does a telegram bot cost',
        'custom telegram bot',
        'telegram bot for business',
        'telegram bot with payments',
      ],
    },
  },

  'how-to-build-mvp': {
    ru: {
      lead:
        'MVP (minimum viable product) — это самая маленькая версия продукта, которая уже решает главную задачу пользователя и позволяет проверить, готовы ли люди ей пользоваться и платить. Ниже — пошаговый план, как сделать MVP так, чтобы он не превратился ни в бесконечную разработку, ни в прототип, который потом придётся выбросить.',
      sections: [
        {
          heading: 'Чем MVP отличается от прототипа и «полной версии»',
          paragraphs: [
            'Прототип показывает, как продукт будет выглядеть, но им нельзя пользоваться по-настоящему. Полная версия пытается закрыть все сценарии сразу и откладывает запуск. MVP находится посередине: это рабочий продукт с одним-двумя ключевыми сценариями, на котором можно получить первых пользователей, оплаты и обратную связь.',
          ],
        },
        {
          heading: 'Шаг 1. Сформулируйте гипотезу',
          paragraphs: [
            'Ответьте одним предложением: кто ваш пользователь, какую проблему он решает и почему ваше решение лучше того, как он справляется сейчас. Всё, что не помогает проверить эту гипотезу, — кандидат на вырезание из первой версии.',
          ],
        },
        {
          heading: 'Шаг 2. Выберите функции для первой версии',
          paragraphs: ['Опишите путь пользователя от первого захода до получения результата и оставьте только то, без чего этот путь не работает.'],
          list: [
            'Регистрация — только если без неё нельзя; иногда достаточно входа по Telegram или ссылки на почту.',
            'Ключевой сценарий: то, ради чего пользователь пришёл.',
            'Оплата — если гипотеза в том, что за продукт платят.',
            'Минимальная админка или даже ручная обработка на старте.',
            'Аналитика: какие шаги проходят пользователи и где уходят.',
          ],
        },
        {
          heading: 'Шаг 3. Выберите способ разработки',
          paragraphs: [
            'No-code-сервисы позволяют быстро проверить идею, но упираются в ограничения, как только логика усложняется. Разработка на заказ стоит дороже на старте, зато MVP сразу строится на архитектуре, которую можно развивать, а не переписывать.',
            'Хороший компромисс — заказная разработка с упором на готовые компоненты: проверенный стек, готовые платёжные сервисы, авторизация через существующие аккаунты. Так первая версия получается быстрой, но не одноразовой.',
          ],
        },
        {
          heading: 'Шаг 4. Сроки и бюджет',
          paragraphs: [
            'Сколько займёт MVP, зависит от технического задания: количества ролей, экранов и интеграций. Небольшой MVP с понятными задачами можно запустить очень быстро — иногда за считаные дни. Чем точнее описан ключевой сценарий, тем точнее оценка и тем меньше переделок по ходу работы.',
          ],
        },
        {
          heading: 'Шаг 5. Запуск и что делать после',
          paragraphs: [
            'Покажите продукт первым пользователям как можно раньше, даже если что-то делается вручную. Смотрите на поведение, а не только на слова: где люди застревают, что используют, за что готовы платить. Следующие итерации добавляют то, что подтвердили данные, а не всё из первоначального списка желаний.',
          ],
          list: [
            'Подключите аналитику и оповещения об ошибках с первого дня.',
            'Соберите обратную связь от первых 10–20 пользователей лично.',
            'Планируйте итерации короткими шагами с рабочим демо в конце каждой.',
          ],
        },
        {
          heading: 'Типичные ошибки',
          paragraphs: [],
          list: [
            'Делать «всё и сразу» и откладывать запуск до идеальной версии.',
            'Экономить на архитектуре так, что после успеха продукт приходится переписывать с нуля.',
            'Не закладывать аналитику и не понимать, работает ли гипотеза.',
            'Не забирать у подрядчика исходный код и доступы.',
          ],
        },
      ],
      faq: [
        {
          question: 'Сколько стоит сделать MVP?',
          answer: 'Зависит от технического задания: ролей, экранов, интеграций и оплаты. Оценку можно получить бесплатно после короткого разбора задачи — со списком функций первой версии и ценой по этапам.',
        },
        {
          question: 'Нужно ли готовое ТЗ, чтобы начать?',
          answer: 'Нет. Достаточно описать идею, пользователя и главный сценарий. Техническое задание для первой версии можно составить вместе.',
        },
        {
          question: 'Можно ли потом развивать MVP, а не переписывать?',
          answer: 'Да, если с самого начала выбрать нормальную архитектуру и стек. Именно поэтому MVP стоит делать не одноразовым прототипом, а первой версией настоящего продукта.',
        },
      ],
      seoTitle: 'Как сделать MVP для стартапа: пошаговый план',
      seoDescription:
        'Как сделать MVP стартапа: гипотеза, выбор функций, no-code или разработка, сроки и бюджет, запуск и типичные ошибки.',
      keywords: [
        'как сделать mvp',
        'разработка mvp',
        'mvp для стартапа',
        'mvp стоимость',
        'минимально жизнеспособный продукт',
        'заказать mvp',
      ],
    },
    en: {
      lead:
        'An MVP (minimum viable product) is the smallest version of a product that already solves the user’s main problem and lets you check whether people will use it and pay for it. Below is a step-by-step plan for building an MVP that turns into neither endless development nor a prototype you will have to throw away.',
      sections: [
        {
          heading: 'How an MVP differs from a prototype and a "full version"',
          paragraphs: [
            'A prototype shows what the product will look like, but nobody can really use it. A full version tries to cover every scenario at once and keeps pushing the launch back. An MVP sits in between: a working product with one or two key flows that gets you first users, first payments and real feedback.',
          ],
        },
        {
          heading: 'Step 1. State your hypothesis',
          paragraphs: [
            'Answer in one sentence: who your user is, what problem they solve and why your solution beats how they handle it today. Anything that does not help test this hypothesis is a candidate for cutting from the first version.',
          ],
        },
        {
          heading: 'Step 2. Pick the features for the first version',
          paragraphs: ['Describe the user’s path from the first visit to getting the result, and keep only what that path cannot work without.'],
          list: [
            'Sign-up — only if unavoidable; sometimes Telegram login or a magic link is enough.',
            'The key flow: the reason the user came.',
            'Payments — if the hypothesis is that people will pay.',
            'A minimal admin, or even manual processing at first.',
            'Analytics: which steps users go through and where they drop off.',
          ],
        },
        {
          heading: 'Step 3. Choose how to build it',
          paragraphs: [
            'No-code tools let you test an idea fast but hit their limits as soon as the logic gets complex. Custom development costs more up front, but the MVP is built on an architecture you can grow instead of rewrite.',
            'A good compromise is custom development that leans on ready-made parts: a proven stack, existing payment services, sign-in through accounts people already have. The first version is quick but not disposable.',
          ],
        },
        {
          heading: 'Step 4. Timeline and budget',
          paragraphs: [
            'How long an MVP takes depends on the spec: the number of roles, screens and integrations. A small MVP with clear goals can go live very quickly — sometimes in a matter of days. The more precisely the key flow is described, the more precise the estimate and the fewer rewrites along the way.',
          ],
        },
        {
          heading: 'Step 5. Launch and what comes next',
          paragraphs: [
            'Show the product to first users as early as possible, even if some things are done by hand. Watch behaviour, not just words: where people get stuck, what they use, what they are willing to pay for. Next iterations add what the data confirmed, not everything from the original wish list.',
          ],
          list: [
            'Set up analytics and error alerts from day one.',
            'Collect feedback from the first 10–20 users in person.',
            'Plan iterations as short steps, each ending with a working demo.',
          ],
        },
        {
          heading: 'Common mistakes',
          paragraphs: [],
          list: [
            'Building "everything at once" and delaying launch until the perfect version.',
            'Cutting corners on architecture so that success means a full rewrite.',
            'Skipping analytics and never knowing whether the hypothesis works.',
            'Not taking the source code and access from the contractor.',
          ],
        },
      ],
      faq: [
        {
          question: 'How much does an MVP cost?',
          answer: 'It depends on the spec: roles, screens, integrations and payments. You can get a free estimate after a short review of the task — with the feature list for the first version and a price per stage.',
        },
        {
          question: 'Do I need a finished spec to start?',
          answer: 'No. Describing the idea, the user and the main flow is enough. The spec for the first version can be written together.',
        },
        {
          question: 'Can an MVP be grown later instead of rewritten?',
          answer: 'Yes, if a sound architecture and stack are chosen from the start. That is exactly why an MVP should be the first version of a real product, not a throwaway prototype.',
        },
      ],
      seoTitle: 'How to build an MVP for a startup: a step-by-step plan',
      seoDescription:
        'How to build a startup MVP: hypothesis, picking features, no-code vs custom development, timeline and budget, launch and common mistakes.',
      keywords: ['how to build an mvp', 'mvp development', 'mvp for startups', 'mvp cost', 'minimum viable product'],
    },
  },

  'website-builder-vs-custom-website': {
    ru: {
      lead:
        'Конструктор (Tilda, Wix, Taplink и другие) — это быстро и недорого на старте. Сайт на заказ — это гибкость, скорость загрузки и полный контроль. Правильный выбор зависит не от того, что «лучше вообще», а от того, какую задачу сайт должен решать для вашего бизнеса. Разберём, где хватит конструктора, а где он начнёт мешать.',
      sections: [
        {
          heading: 'Когда конструктора достаточно',
          paragraphs: ['Конструктор — разумный выбор, если сайт выполняет роль визитки и не завязан на сложные процессы.'],
          list: [
            'Лендинг для одной услуги или мероприятия.',
            'Сайт-визитка: о компании, услуги, контакты, форма заявки.',
            'Нужно запустить быстро и проверить спрос.',
            'Нет интеграций, кроме формы заявки и мессенджеров.',
          ],
        },
        {
          heading: 'Когда конструктор начинает мешать',
          paragraphs: ['Ограничения конструктора проявляются по мере роста бизнеса. Типичные сигналы:'],
          list: [
            'Нужен личный кабинет, онлайн-запись, расчёт цены или другая логика, которой нет в шаблонах.',
            'Каталог из сотен или тысяч товаров с фильтрами и синхронизацией с 1С или складом.',
            'Сайт медленно грузится на мобильных, а это влияет на позиции в Google и Яндексе.',
            'Нужны интеграции с CRM, маркетплейсами, службами доставки и оплаты, которых нет в списке платформы.',
            'Ежемесячные платежи за тарифы и дополнения растут вместе с бизнесом.',
          ],
        },
        {
          heading: 'SEO: в чём разница',
          paragraphs: [
            'На конструкторе можно настроить заголовки и описания страниц, но многое остаётся за платформой: лишний код, скорость загрузки, структура адресов, микроразметка, работа с языковыми версиями. Сайт на заказ можно сделать с серверным рендерингом, чистыми адресами, sitemap и schema.org-разметкой под каждый тип страниц — это то, что поисковики оценивают при ранжировании.',
          ],
        },
        {
          heading: 'Стоимость: на старте и на дистанции',
          paragraphs: [
            'Конструктор дешевле на старте, но вы платите за него каждый месяц, пока сайт работает, и не владеете кодом. Сайт на заказ требует вложений в разработку, а дальше — только хостинг и доработки по необходимости. Сколько стоит конкретный сайт, зависит от технического задания: количества страниц, функций и интеграций.',
          ],
        },
        {
          heading: 'Сравнение коротко',
          paragraphs: [],
          list: [
            'Скорость запуска: конструктор быстрее для простых сайтов; заказной сайт выигрывает, когда нужна нестандартная логика.',
            'Гибкость: конструктор ограничен шаблонами и платформой; заказной сайт делает что угодно.',
            'SEO и скорость: на заказе есть полный контроль над кодом и разметкой.',
            'Владение: на конструкторе сайт живёт на платформе; заказной сайт и код принадлежат вам.',
            'Масштабирование: заказной сайт растёт вместе с бизнесом без переезда.',
          ],
        },
        {
          heading: 'Как принять решение',
          paragraphs: [
            'Если сайт нужен, чтобы рассказать о компании и собрать заявки, начните с конструктора. Если сайт — это инструмент продаж или работы с клиентами (каталог, запись, личный кабинет, интеграции), лучше сразу делать на заказ, чтобы не переезжать через год. Можно и поэтапно: сначала лендинг, затем — заказной сервис, когда станет понятно, какие функции нужны.',
          ],
        },
      ],
      faq: [
        {
          question: 'Можно ли перенести сайт с Tilda или Wix на свой?',
          answer: 'Да. Переносим структуру, тексты и адреса страниц, настраиваем редиректы, чтобы не потерять позиции в поиске, и добавляем функции, которых не хватало.',
        },
        {
          question: 'Сайт на заказ сложно редактировать самому?',
          answer: 'Нет, если сделать админ-панель: тексты, услуги, товары и кейсы меняются без программиста, как в конструкторе.',
        },
        {
          question: 'Сайт на конструкторе хуже продвигается в поиске?',
          answer: 'Для небольших сайтов разница может быть незаметной. Для каталогов, многоязычных сайтов и конкурентных ниш контроль над скоростью, кодом и разметкой даёт заказному сайту преимущество.',
        },
      ],
      seoTitle: 'Сайт на конструкторе или на заказ: что выбрать бизнесу',
      seoDescription:
        'Tilda, Wix или разработка сайта на заказ: когда хватит конструктора, когда он мешает продажам и SEO, сравнение стоимости и возможностей.',
      keywords: [
        'сайт на конструкторе или на заказ',
        'tilda или разработка сайта',
        'конструктор сайтов или программист',
        'разработка сайта на заказ',
        'переезд с tilda',
        'сайт для бизнеса',
      ],
    },
    en: {
      lead:
        'A website builder (Tilda, Wix, Squarespace and the like) is fast and cheap to start with. A custom website gives you flexibility, fast loading and full control. The right choice depends not on what is "better in general" but on what the site has to do for your business. Here is when a builder is enough and when it starts getting in the way.',
      sections: [
        {
          heading: 'When a builder is enough',
          paragraphs: ['A builder is a sensible choice when the site is a business card and is not tied to complex processes.'],
          list: [
            'A landing page for one service or event.',
            'A business-card site: about, services, contacts, a contact form.',
            'You need to launch fast and test demand.',
            'No integrations beyond a contact form and messengers.',
          ],
        },
        {
          heading: 'When a builder starts holding you back',
          paragraphs: ['A builder’s limits show up as the business grows. Typical signs:'],
          list: [
            'You need a customer portal, online booking, a price calculator or other logic the templates lack.',
            'A catalog of hundreds or thousands of products with filters and sync with your ERP or warehouse.',
            'The site loads slowly on mobile, which hurts rankings in Google.',
            'You need integrations with a CRM, marketplaces, delivery or payment services that the platform does not offer.',
            'Monthly fees for plans and add-ons grow along with the business.',
          ],
        },
        {
          heading: 'SEO: what is the difference',
          paragraphs: [
            'On a builder you can set page titles and descriptions, but much is left to the platform: extra code, loading speed, URL structure, structured data, language versions. A custom site can have server-side rendering, clean URLs, a sitemap and schema.org markup for every page type — the things search engines weigh when ranking.',
          ],
        },
        {
          heading: 'Cost: up front and over time',
          paragraphs: [
            'A builder is cheaper to start, but you pay every month for as long as the site runs, and you do not own the code. A custom site needs an investment in development, then only hosting and improvements when needed. What a specific site costs depends on the spec: the number of pages, features and integrations.',
          ],
        },
        {
          heading: 'Comparison in short',
          paragraphs: [],
          list: [
            'Launch speed: a builder is faster for simple sites; custom wins when the logic is non-standard.',
            'Flexibility: a builder is limited by templates and the platform; custom can do anything.',
            'SEO and speed: custom gives full control over code and markup.',
            'Ownership: a builder site lives on the platform; a custom site and its code are yours.',
            'Scaling: a custom site grows with the business without a migration.',
          ],
        },
        {
          heading: 'How to decide',
          paragraphs: [
            'If the site is there to present the company and collect leads, start with a builder. If the site is a sales or customer tool (catalog, booking, customer portal, integrations), it is better to build it custom from the start so you do not have to migrate a year later. You can also go in stages: a landing page first, then a custom service once it is clear which features are needed.',
          ],
        },
      ],
      faq: [
        {
          question: 'Can a site be moved from Tilda or Wix to a custom one?',
          answer: 'Yes. The structure, texts and page URLs are carried over, redirects are set up so search rankings are not lost, and the missing features are added.',
        },
        {
          question: 'Is a custom site hard to edit yourself?',
          answer: 'No, not with an admin panel: texts, services, products and case studies are edited without a developer, just like in a builder.',
        },
        {
          question: 'Do builder sites rank worse?',
          answer: 'For small sites the difference may be invisible. For catalogs, multilingual sites and competitive niches, control over speed, code and markup gives a custom site the edge.',
        },
      ],
      seoTitle: 'Website builder or custom website: what to choose for a business',
      seoDescription:
        'Tilda, Wix or a custom-built website: when a builder is enough, when it hurts sales and SEO, a comparison of cost and capabilities.',
      keywords: ['website builder vs custom website', 'wix or custom website', 'custom website development', 'migrate from tilda', 'business website'],
    },
  },

  'custom-crm-vs-ready-made': {
    ru: {
      lead:
        'Готовые CRM вроде amoCRM и Битрикс24 закрывают типовые продажи: воронка, сделки, задачи, звонки. Но у многих компаний процесс не типовой, и тогда сотрудники начинают работать «вокруг» CRM — в таблицах, мессенджерах и блокнотах. Разберём, когда готовой системы достаточно, а когда своя CRM или интеграция окупается.',
      sections: [
        {
          heading: 'Когда готовой CRM достаточно',
          paragraphs: [],
          list: [
            'Продажи идут по стандартной воронке: заявка, звонок, предложение, оплата.',
            'Небольшая команда и мало ролей.',
            'Нужные интеграции уже есть в маркетплейсе виджетов.',
            'Процесс можно описать стандартными полями и статусами.',
          ],
        },
        {
          heading: 'Признаки, что готовая CRM мешает',
          paragraphs: ['Если вы узнаёте свою компанию в нескольких пунктах ниже, скорее всего, CRM уже тормозит работу:'],
          list: [
            'Часть данных живёт в Excel или Google Таблицах, потому что в CRM для них нет места.',
            'Менеджеры вручную переносят заказы между CRM, 1С и сайтом.',
            'Процесс включает производство, склад, выезд мастера или согласования, которых нет в стандартной воронке.',
            'Стоимость лицензий растёт с каждым новым сотрудником.',
            'Виджеты и доработки конфликтуют между собой, а отчёты всё равно собираются вручную.',
          ],
        },
        {
          heading: 'Три варианта решения',
          paragraphs: [
            'Интеграция. Оставляем готовую CRM, но связываем её с сайтом, 1С, маркетплейсами и мессенджерами через API. Данные перестают переноситься руками, а сотрудники работают в привычной системе. Часто это самый быстрый способ убрать рутину.',
            'Надстройка. Готовая CRM остаётся основой, а для нестандартной части процесса делается отдельный модуль: расчёт заказа, кабинет клиента, складской учёт или дашборд руководителя.',
            'Своя CRM. Система строится под ваш процесс целиком: свои сущности, роли, статусы, отчёты и интеграции. Нет оплаты за каждого пользователя, а данные и код принадлежат компании.',
          ],
        },
        {
          heading: 'Когда своя CRM окупается',
          paragraphs: [
            'Своя система выгодна, когда процесс — ваше конкурентное преимущество и его нельзя упростить до стандартной воронки; когда команда большая и лицензии стоят заметных денег; когда нужна глубокая связка с производством, складом или собственными сервисами. Стоимость разработки зависит от технического задания: количества ролей, сущностей и интеграций.',
          ],
        },
        {
          heading: 'Как начать без риска',
          paragraphs: ['Не обязательно заменять всё сразу. Безопасный путь:'],
          list: [
            'Опишите процесс как есть: кто, что и в какой системе делает.',
            'Найдите места, где теряется больше всего времени или заявок.',
            'Начните с интеграции или одного модуля, который закрывает самую болезненную точку.',
            'Переносите остальное поэтапно, когда первая часть себя оправдала.',
          ],
        },
      ],
      faq: [
        {
          question: 'Можно ли перенести данные из amoCRM или Битрикс24 в свою CRM?',
          answer: 'Да. Клиенты, сделки, история и файлы выгружаются через API и переносятся в новую систему; на время перехода обе системы могут работать параллельно.',
        },
        {
          question: 'Можно ли связать CRM с 1С и сайтом?',
          answer: 'Да. Заказы с сайта и маркетплейсов попадают в CRM автоматически, а остатки, цены и статусы оплаты синхронизируются с 1С.',
        },
        {
          question: 'Сколько стоит разработка своей CRM?',
          answer: 'Зависит от процесса: количества ролей, сущностей, отчётов и интеграций. После разбора процесса можно предложить объём первой версии и оценку по этапам.',
        },
      ],
      seoTitle: 'Своя CRM или amoCRM / Битрикс24: когда разработка окупается',
      seoDescription:
        'Готовая CRM или разработка своей: признаки, что amoCRM или Битрикс24 мешают, варианты — интеграция, модуль или своя система.',
      keywords: [
        'разработка crm на заказ',
        'своя crm или amocrm',
        'битрикс24 или своя crm',
        'crm под свой бизнес-процесс',
        'интеграция crm с 1с',
        'заказать crm систему',
      ],
    },
    en: {
      lead:
        'Off-the-shelf CRMs such as HubSpot, Pipedrive or Bitrix24 cover standard sales: pipeline, deals, tasks, calls. But many companies have a process that is not standard, and staff start working "around" the CRM — in spreadsheets, messengers and notebooks. Here is when a ready-made system is enough, and when your own CRM or an integration pays off.',
      sections: [
        {
          heading: 'When a ready-made CRM is enough',
          paragraphs: [],
          list: [
            'Sales follow a standard pipeline: lead, call, proposal, payment.',
            'A small team with few roles.',
            'The integrations you need already exist in the app marketplace.',
            'The process fits standard fields and statuses.',
          ],
        },
        {
          heading: 'Signs the ready-made CRM is in the way',
          paragraphs: ['If you recognise your company in several of the points below, the CRM is probably already slowing work down:'],
          list: [
            'Part of the data lives in Excel or Google Sheets because the CRM has no place for it.',
            'Managers copy orders by hand between the CRM, accounting and the website.',
            'The process includes production, warehouse, field visits or approvals that the standard pipeline lacks.',
            'License costs grow with every new employee.',
            'Add-ons conflict with each other, and reports are still assembled by hand.',
          ],
        },
        {
          heading: 'Three ways to solve it',
          paragraphs: [
            'Integration. Keep the ready-made CRM but connect it to the website, accounting, marketplaces and messengers via API. Data stops being copied by hand and staff stay in a familiar system. Often the fastest way to remove routine work.',
            'Add-on. The ready-made CRM stays at the core, and the non-standard part of the process gets its own module: order calculation, customer portal, inventory or a management dashboard.',
            'Your own CRM. The system is built entirely around your process: your entities, roles, statuses, reports and integrations. No per-seat fees, and the data and code belong to the company.',
          ],
        },
        {
          heading: 'When your own CRM pays off',
          paragraphs: [
            'Your own system is worth it when the process is your competitive edge and cannot be simplified into a standard pipeline; when the team is large and licenses cost real money; when you need deep links with production, warehouse or your own services. The development cost depends on the spec: the number of roles, entities and integrations.',
          ],
        },
        {
          heading: 'How to start without risk',
          paragraphs: ['You do not have to replace everything at once. The safe path:'],
          list: [
            'Describe the process as it is: who does what, and in which system.',
            'Find where the most time or leads are lost.',
            'Start with an integration or one module that fixes the most painful spot.',
            'Move the rest in stages once the first part has paid for itself.',
          ],
        },
      ],
      faq: [
        {
          question: 'Can data be moved from an existing CRM to a custom one?',
          answer: 'Yes. Customers, deals, history and files are exported via API and imported into the new system; both can run side by side during the transition.',
        },
        {
          question: 'Can a CRM be connected to accounting and the website?',
          answer: 'Yes. Orders from the website and marketplaces land in the CRM automatically, while stock, prices and payment statuses sync with your accounting system.',
        },
        {
          question: 'How much does a custom CRM cost?',
          answer: 'It depends on the process: the number of roles, entities, reports and integrations. After reviewing the process, you get a scope for the first version and an estimate per stage.',
        },
      ],
      seoTitle: 'Custom CRM or off-the-shelf: when building your own pays off',
      seoDescription:
        'Ready-made CRM or a custom one: signs your CRM is in the way, and the options — integration, an add-on module or your own system.',
      keywords: ['custom crm development', 'custom crm vs off the shelf', 'crm for your business process', 'crm integration', 'build a crm'],
    },
  },
};
