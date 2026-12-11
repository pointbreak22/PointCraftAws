using Domain.Entities;

namespace WebAPI.SeedData;

// Content for the ARTstil case study: added by revision 4 next to whatever case studies the admin
// already has, then refreshed by revision 7 with the live site link and a fuller write-up
// (see ContentSeeder).
public static class ArtstilCaseStudy
{
    public const string Slug = "artstil-advertising-store";
    public const string LiveUrl = "https://premierartstil.eu";

    // The "Migration" result: revision 9 rewrites the old value while the case study still holds it.
    public const string Revision4MigrationValue = "WordPress → Next.js";
    public const string MigrationValue = "WordPress → Next + Nest";

    // English task and solution as revision 4 seeded them: revision 7 only rewrites the texts
    // while they still match, so a case study the admin already edited keeps their wording.
    public const string Revision4TaskEn = "Replace an advertising agency's WordPress site with a custom store: products with prices go to the cart and checkout, services priced on request become lead forms, and every order and lead reaches 1C.";
    public const string Revision4SolutionEn = "A pnpm monorepo with Next.js 16 (App Router) and a NestJS 11 REST API on PostgreSQL and Prisma; orders and leads reach 1C and email through a transactional outbox; Docker Compose and Nginx on a single cloud VM with nightly backups.";

    public static SiteCaseStudy Create()
    {
        var caseStudy = new SiteCaseStudy { Slug = Slug };
        ApplyContent(caseStudy);
        return caseStudy;
    }

    /// <summary>Writes the current seeded copy, results and live link onto an existing case study.</summary>
    public static void ApplyContent(SiteCaseStudy caseStudy)
    {
        caseStudy.TitleEn = "ARTstil: online store for an advertising agency with 1C integration";
        caseStudy.TitleRu = "АРТстиль: интернет-магазин рекламного агентства с обменом с 1С";
        caseStudy.TaskEn = "An advertising agency in Moldova sells thousands of very different items, from road signs priced per piece to custom signage and printing that need a quote. The goal was to replace its WordPress site with a custom store where priced products go to the cart, services priced on request become leads, and every order and lead reaches 1C.";
        caseStudy.TaskRu = "Рекламное агентство из Молдовы продаёт тысячи очень разных позиций: от дорожных знаков с ценой за штуку до вывесок и полиграфии, которые считаются под заказ. Нужно было заменить сайт на WordPress собственным магазином: товары с ценой — в корзину и заказ, услуги с ценой «от» — в заявку, а все заказы и заявки — в 1С.";
        caseStudy.SolutionEn = "A pnpm monorepo with Next.js 16 (App Router) and a NestJS 11 REST API on PostgreSQL and Prisma. A catalog of over 2,000 products and services, a storefront in three languages with prices in four currencies, and lead forms that accept design files. Orders and leads reach 1C and email through a transactional outbox, and the site runs in Docker Compose behind Nginx with nightly backups.";
        caseStudy.SolutionRu = "pnpm-монорепозиторий: Next.js 16 (App Router) и REST API на NestJS 11 с PostgreSQL и Prisma. Каталог из более чем 2 000 товаров и услуг, витрина на трёх языках с ценами в четырёх валютах и заявки с приложенными макетами. Заказы и заявки уходят в 1С и на почту через transactional outbox, сайт работает в Docker Compose за Nginx с ночными бэкапами.";
        caseStudy.BodyEn = """
            The catalog holds over 2,000 positions in four sections: outdoor advertising, advertising services, promotional products and billboard rental. Products with a price, such as more than 130 road signs sold per piece, go into the cart and become an order. Services priced "from" or on request become a lead: the customer chooses whether they order as a private person or a company, leaves the contact methods they prefer (phone, Viber, WhatsApp, Telegram or email) and can attach their own layouts in CDR, DXF, AI, PDF and other formats. Billboard and lightbox rental is a separate section with locations across Transnistria and prices per square meter.

            The storefront is in Russian, Romanian and English with a language prefix in every URL, and the first visit picks the language from a cookie, the visitor's country and browser settings. Prices are shown in four currencies with exchange rates pulled from the national bank, and the server always recalculates the total. Every category and product has its own indexable page, so search engines can index the whole catalog.

            Orders and leads are written together with an outbox event in one database transaction, and a background worker delivers them to 1C and email with retries and backoff, so nothing is lost if 1C is temporarily down. The admin panel covers the catalog with photos and video, orders, leads, customers and company details, site colors, and the 1C exchange status with manual retry. Customers can sign in with Google and keep a wishlist.

            The project runs in Docker Compose behind Nginx on one cloud VM. The database and uploaded media are backed up every night, with copies also sent to Google Drive, and there are written instructions for restoring the whole site on another server. The site is live at premierartstil.eu.
            """;
        caseStudy.BodyRu = """
            В каталоге более 2 000 позиций в четырёх разделах: наружная реклама, рекламные услуги, рекламная продукция и аренда конструкций. Товары с ценой, например больше 130 дорожных знаков поштучно, попадают в корзину и становятся заказом. Услуги с ценой «от» или по расчёту оформляются заявкой: клиент выбирает, заказывает он как частное лицо или как организация, оставляет удобные способы связи (телефон, Viber, WhatsApp, Telegram или email) и может приложить свои макеты в CDR, DXF, AI, PDF и других форматах. Аренда щитов, билбордов и лайтбоксов — отдельный раздел с местами по всему Приднестровью и ценой за квадратный метр.

            Витрина на русском, румынском и английском с языковым префиксом в каждом адресе, а при первом заходе язык выбирается по cookie, стране посетителя и настройкам браузера. Цены показываются в четырёх валютах по курсу национального банка, итог всегда пересчитывает сервер. У каждой категории и каждого товара своя индексируемая страница, и поисковики индексируют весь каталог.

            Заказ или заявка записываются вместе с событием outbox в одной транзакции, а фоновый обработчик доставляет их в 1С и на почту с повторами и паузами между попытками, поэтому ничего не теряется, даже если 1С временно недоступна. В админке — каталог с фото и видео, заказы, заявки, клиенты и реквизиты, цвета сайта и состояние обмена с 1С с ручным повтором. Покупатели могут входить через Google и вести избранное.

            Проект работает в Docker Compose за Nginx на одной облачной VM. База и загруженные файлы каждую ночь копируются в бэкап, в том числе в Google Drive, и есть инструкция по восстановлению всего сайта на другом сервере. Сайт работает по адресу premierartstil.eu.
            """;
        caseStudy.Stack = ["Next.js 16", "React", "NestJS 11", "TypeScript", "PostgreSQL 16", "Prisma", "pnpm monorepo", "Docker Compose", "Nginx", "1C integration"];
        caseStudy.ServiceSlugs = ["marketplaces-ecommerce", "legacy-migration", "devops-cloud"];
        caseStudy.Url = LiveUrl;
        caseStudy.Results =
        [
            new("Products and services in the catalog", "Товаров и услуг в каталоге", "2 000+"),
            new("Storefront languages", "Языка витрины", "3"),
            new("Currencies", "Валюты", "4"),
            new("Migration", "Миграция", MigrationValue),
        ];
    }
}
