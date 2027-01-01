using Domain.Entities;

namespace WebAPI.SeedData;

// The "website support & ongoing development" service, added by content revision 8 after the
// admin's current services (see ContentSeeder). Skipped if a service with this slug already exists.
public static class SupportService
{
    public const string Slug = "support-maintenance";

    public static SiteService Create() => new()
    {
        Slug = Slug,
        Icon = "wrench",
        TitleEn = "Website support & ongoing development",
        TitleRu = "Техподдержка и развитие сайта",
        DescriptionEn = "We take over websites and web services, ours or built by others, to fix bugs, keep them updated, watch uptime and add features as the business grows.",
        DescriptionRu = "Берём на сопровождение сайты и сервисы — свои и чужие: исправляем ошибки, обновляем, следим за доступностью и дорабатываем под задачи бизнеса.",
        FeaturesEn =
        [
            "Uptime and error monitoring, regular backups",
            "Dependency, framework and security updates",
            "Bug fixes and small changes on request",
            "Speed-ups, SEO fixes and new features",
        ],
        FeaturesRu =
        [
            "Мониторинг доступности и ошибок, резервные копии",
            "Обновление зависимостей, фреймворков и закрытие уязвимостей",
            "Исправление ошибок и небольшие доработки по заявкам",
            "Ускорение, SEO-правки и новые функции",
        ],
        AudienceEn = "Companies with a working site or service and no developer of their own",
        AudienceRu = "Компании с работающим сайтом или сервисом без своего разработчика",
        BodyEn = """
            A site keeps earning only while it works: forms send leads, payments go through, pages open fast and the catalog stays up to date. Once it is launched, someone has to watch all of that: otherwise problems surface when customers are already leaving.

            We set up monitoring of uptime and errors, regular backups and updates of the framework, libraries and server, so known vulnerabilities get closed before they are exploited. Bugs and small changes are handled on request, and larger improvements are planned as separate stages.

            If the project was built by another team, we start with an audit: code, hosting, access and weak spots. You get a list of what needs fixing first. Access to the code, hosting and domain stays with you, and every change is visible in the repository.
            """,
        BodyRu = """
            Сайт приносит деньги, только пока работает: формы отправляют заявки, оплата проходит, страницы быстро открываются, а каталог актуален. После запуска за всем этим кто-то должен следить — иначе о проблемах узнают, когда клиенты уже уходят.

            Мы настраиваем мониторинг доступности и ошибок, регулярные резервные копии и обновления фреймворка, библиотек и сервера, чтобы известные уязвимости закрывались раньше, чем ими воспользуются. Ошибки и небольшие правки решаем по заявкам, а крупные доработки планируем отдельными этапами.

            Если проект делала другая команда, начинаем с аудита: код, хостинг, доступы и слабые места. Вы получаете список того, что нужно исправить в первую очередь. Доступы к коду, хостингу и домену остаются у вас, а каждое изменение видно в репозитории.
            """,
    };
}
