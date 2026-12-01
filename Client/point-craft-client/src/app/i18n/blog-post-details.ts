import { Locale } from '../interfaces/locale';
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

export const BLOG_POST_DETAILS: Record<string, Record<Locale, BlogPostDetails>> = {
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
