using Domain.Entities;

namespace WebAPI.SeedData;

// The "Telegram bots & Mini Apps" and "B2B portal" services, added by content revision 13 after the
// admin's current services (see ContentSeeder). Each is skipped if a service with its slug already exists.
// Their FAQs are static in the client (src/app/i18n/service-faq.ts).
public static class TelegramAndB2bServices
{
    public const string TelegramSlug = "telegram-bots";
    public const string B2bSlug = "b2b-portal";

    public static IReadOnlyList<SiteService> Create() => [Telegram(), B2b()];

    private static SiteService Telegram() => new()
    {
        Slug = TelegramSlug,
        Icon = "telegram",
        TitleEn = "Telegram bots & Mini Apps",
        TitleRu = "Telegram-боты и Mini Apps",
        DescriptionEn = "We build Telegram bots and Mini Apps for business: bookings and orders, payments, manager alerts, broadcasts and a client account right inside Telegram.",
        DescriptionRu = "Делаем Telegram-ботов и Mini Apps для бизнеса: запись и приём заказов, оплата, уведомления менеджеру, рассылки и личный кабинет прямо в Telegram.",
        FeaturesEn =
        [
            "Bots for bookings, orders, leads and customer support",
            "Mini Apps: catalog, cart, booking calendar and client account inside Telegram",
            "Payments in Telegram, manager alerts and broadcasts",
            "Connected to your CRM, 1C, Google Sheets or website",
        ],
        FeaturesRu =
        [
            "Боты для записи, заказов, заявок и поддержки клиентов",
            "Mini Apps: каталог, корзина, запись и личный кабинет внутри Telegram",
            "Оплата в Telegram, уведомления менеджеру и рассылки",
            "Связь с вашей CRM, 1С, Google Sheets или сайтом",
        ],
        AudienceEn = "Shops, booking-based services, schools and companies whose customers already message them on Telegram",
        AudienceRu = "Магазины, сервисы с записью, школы и компании, чьи клиенты уже пишут им в Telegram",
        BodyEn = """
            Your customers already have Telegram open, so a bot or a Mini App lets them book, order or pay without downloading an app or signing up on a website. For the business it means fewer calls and chats to answer by hand: requests arrive in a consistent format and nothing gets lost.

            A bot works through buttons and messages: it takes leads and bookings, answers common questions, sends order statuses, reminders and broadcasts, and alerts the manager in a work chat. A Mini App is a full web app that opens inside Telegram: a catalog with photos and filters, a cart, a booking calendar or a client account, with sign-in through the Telegram account. We often build both together: the bot brings the customer in and sends notifications, and the Mini App provides the comfortable interface.

            We connect the bot to what you already use: orders and leads go to your CRM, 1C or Google Sheets, payments go through providers that work with Telegram, and products and prices are pulled from your catalog. You get an admin panel for texts, products and broadcasts, plus the source code and all access.
            """,
        BodyRu = """
            Telegram у ваших клиентов уже открыт, поэтому бот или Mini App позволяет записаться, заказать или оплатить без установки приложения и регистрации на сайте. Для бизнеса это меньше звонков и переписки вручную: заявки приходят в одном формате и не теряются.

            Бот работает кнопками и сообщениями: принимает заявки и запись, отвечает на частые вопросы, присылает статусы заказов, напоминания и рассылки, уведомляет менеджера в рабочий чат. Mini App — это полноценное веб-приложение внутри Telegram: каталог с фото и фильтрами, корзина, календарь записи или личный кабинет, вход через аккаунт Telegram. Часто мы делаем связку: бот приводит клиента и присылает уведомления, а Mini App отвечает за удобный интерфейс.

            Подключаем бота к тому, чем вы уже пользуетесь: заказы и заявки уходят в CRM, 1С или Google Sheets, оплата проходит через провайдеров, которые работают с Telegram, а товары и цены подтягиваются из вашего каталога. Вы получаете админку для текстов, товаров и рассылок, исходный код и все доступы.
            """,
    };

    private static SiteService B2b() => new()
    {
        Slug = B2bSlug,
        Icon = "package",
        TitleEn = "B2B portal for wholesale clients & dealers",
        TitleRu = "B2B-портал для оптовых клиентов и дилеров",
        DescriptionEn = "A client portal for wholesale buyers and dealers: their own prices and discounts, online orders, stock levels, documents and integration with 1C and CRM.",
        DescriptionRu = "Личный кабинет для оптовых клиентов и дилеров: свои цены и скидки, заказы онлайн, остатки, документы и интеграция с 1С и CRM.",
        FeaturesEn =
        [
            "Individual prices, discounts and terms for each client",
            "Online ordering: catalog, stock levels, repeat orders, statuses",
            "Documents: invoices, delivery notes, reconciliation statements, balance owed",
            "Integration with 1C, CRM and the warehouse, roles for managers and dealers",
        ],
        FeaturesRu =
        [
            "Индивидуальные цены, скидки и условия для каждого клиента",
            "Заказы онлайн: каталог, остатки на складе, повтор заказа, статусы",
            "Документы: счета, накладные, акты сверки, задолженность",
            "Интеграция с 1С, CRM и складом, роли для менеджеров и дилеров",
        ],
        AudienceEn = "Manufacturers, distributors and wholesale companies that take orders by phone, email and messengers",
        AudienceRu = "Производители, дистрибьюторы и оптовые компании, которые принимают заказы по телефону, почте и в мессенджерах",
        BodyEn = """
            In wholesale, orders often still arrive by phone, email and messengers: a manager checks stock, looks up the client's price, re-types the order into the accounting system and sends documents by hand. It is slow, error-prone and depends on whether the manager is available.

            A B2B portal gives each client their own account. They see the catalog with their own prices and discounts, current stock levels and lead times, place an order or repeat a previous one, and track its status. Invoices, delivery notes, reconciliation statements and the balance owed are always at hand, so the manager no longer has to send them on request.

            The portal is built around integration with your systems: products, prices, stock and counterparties come from 1C, and orders go straight back into it; CRM, the warehouse and other services are connected through their APIs. We set up roles for clients, their employees, dealers and your managers, and launch the first version with what matters most, then grow it based on client feedback.
            """,
        BodyRu = """
            В опте заказы до сих пор часто приходят по телефону, почте и в мессенджерах: менеджер проверяет остатки, ищет цену для этого клиента, перебивает заказ в учётную систему и вручную отправляет документы. Это медленно, ведёт к ошибкам и зависит от того, на месте ли менеджер.

            B2B-портал даёт каждому клиенту свой кабинет. Он видит каталог со своими ценами и скидками, актуальные остатки и сроки поставки, оформляет заказ или повторяет прошлый и следит за его статусом. Счета, накладные, акты сверки и задолженность всегда под рукой — менеджеру больше не нужно присылать их по просьбе.

            Портал строится вокруг интеграции с вашими системами: товары, цены, остатки и контрагенты приходят из 1С, а заказы сразу возвращаются в неё; CRM, склад и другие сервисы подключаем по API. Настраиваем роли для клиентов, их сотрудников, дилеров и ваших менеджеров, запускаем первую версию с самым важным и дорабатываем по отзывам клиентов.
            """,
    };
}
