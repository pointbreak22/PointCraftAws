using System.Text.RegularExpressions;
using Domain.Entities;
using Infrastructure.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace WebAPI.SeedData;

// Landing content is admin-editable, so the seeder must never clobber the admin's edits — but a
// release sometimes needs to rewrite the seeded copy itself (the "PointBreak Lab" relaunch did).
// Each such rewrite is a numbered revision, applied once and recorded in AppliedContentRevisions:
//
//   revision 2 — relaunch: new services/tech stack/trust points, the first real case studies,
//                and slugs for every service and case study (they now have their own pages).
//   revision 3 — Python (Django / Flask) and Java (Spring Boot) added to the Backend tech stack.
//   revision 4 — the ARTstil case study, appended after the existing ones.
//   revision 5 — tech stack: NestJS, wider Desktop, more technologies, Mobile/AI/Integrations cards.
//   revision 6 — the "MVP launch in 3–6 weeks" trust point no longer promises a fixed timeline.
//   revision 7 — the ARTstil case study gets its live site link and a fuller write-up.
//   revision 8 — the "Website support & ongoing development" service, appended after the others.
//   revision 9 — the ARTstil "Migration" result reads "WordPress → Next + Nest" (backend is NestJS too).
//   revision 10 — case studies no longer link to their GitHub repositories (the footer links the
//                 GitHub profile); the messenger links to its live demo instead.
//   revision 11 — two Python case studies (DocMind, PriceRadar), appended after the existing ones.
//   revision 12 — DocMind is described as an assistant over any text source, not only documents.
//   revision 13 — the "Telegram bots & Mini Apps" and "B2B portal" services, appended after the others.
//   revision 14 — plainer punctuation in the English texts (see PlainTypography).
//
// A table is only rewritten when it's empty or still holds exactly the original seed (matched
// by English title); anything the admin added or renamed is kept and just gets a slug.
public static partial class ContentSeeder
{
    private const int RelaunchRevision = 2;
    private const int BackendLanguagesRevision = 3;
    private const int ArtstilRevision = 4;
    private const int TechStackExpansionRevision = 5;
    private const int MvpTrustPointRevision = 6;
    private const int ArtstilLiveSiteRevision = 7;
    private const int SupportServiceRevision = 8;
    private const int ArtstilMigrationResultRevision = 9;
    private const int ProjectLinksRevision = 10;
    private const int PythonCaseStudiesRevision = 11;
    private const int DocMindSourcesRevision = 12;
    private const int TelegramAndB2bServicesRevision = 13;
    private const int PlainTypographyRevision = 14;
    private static readonly string[] BackendLanguages = ["Python (Django / Flask)", "Java (Spring Boot)"];

    // English titles of the content seeded before the relaunch (revision 1, never recorded as a
    // row — it predates AppliedContentRevisions). Used to tell "untouched seed" from admin edits.
    private static readonly HashSet<string> OriginalTrustPoints =
        ["PageSpeed 90+ out of the box", "SSR on Angular, Next.js, or Nuxt", "Ready-made integrations: 1C, CRM, payment gateways", "Project launch in 3–6 weeks"];
    private static readonly HashSet<string> OriginalServices =
        ["Web services & custom systems", "Desktop apps: Windows & cross-platform", "SEO catalog & e-commerce", "SEO audit & performance"];
    private static readonly HashSet<string> OriginalTechStack =
        ["Frontend", "Styling", "Backend", "Desktop", "Data & cache"];

    public static async Task SeedAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken = default)
    {
        var applied = await db.AppliedContentRevisions.Select(x => x.Revision).ToListAsync(cancellationToken);

        if (!applied.Contains(RelaunchRevision))
        {
            await ApplyRelaunchAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = RelaunchRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(BackendLanguagesRevision))
        {
            await AddBackendLanguagesAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = BackendLanguagesRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(ArtstilRevision))
        {
            await AddArtstilCaseStudyAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = ArtstilRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(TechStackExpansionRevision))
        {
            await TechStackExpansion.ApplyAsync(db, logger, TechStackExpansionRevision, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = TechStackExpansionRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(MvpTrustPointRevision))
        {
            await RewordMvpTrustPointAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = MvpTrustPointRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(ArtstilLiveSiteRevision))
        {
            await RefreshArtstilCaseStudyAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = ArtstilLiveSiteRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(SupportServiceRevision))
        {
            await AddSupportServiceAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = SupportServiceRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(ArtstilMigrationResultRevision))
        {
            await UpdateArtstilMigrationResultAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = ArtstilMigrationResultRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(ProjectLinksRevision))
        {
            await ReplaceRepositoryLinksAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = ProjectLinksRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(PythonCaseStudiesRevision))
        {
            await AddPythonCaseStudiesAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = PythonCaseStudiesRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(DocMindSourcesRevision))
        {
            await WidenDocMindSourcesAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = DocMindSourcesRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(TelegramAndB2bServicesRevision))
        {
            await AddTelegramAndB2bServicesAsync(db, logger, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = TelegramAndB2bServicesRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }

        if (!applied.Contains(PlainTypographyRevision))
        {
            await PlainTypography.ApplyAsync(db, logger, PlainTypographyRevision, cancellationToken);
            db.AppliedContentRevisions.Add(new AppliedContentRevision { Revision = PlainTypographyRevision, AppliedAtUtc = DateTime.UtcNow });
            await db.SaveChangesAsync(cancellationToken);
        }
    }

    // Only a result that still holds the seeded value is rewritten; anything the admin changed is kept.
    private static async Task UpdateArtstilMigrationResultAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var caseStudy = await db.SiteCaseStudies.FirstOrDefaultAsync(x => x.Slug == ArtstilCaseStudy.Slug, cancellationToken);
        if (caseStudy is null || !caseStudy.Results.Any(x => x.Value == ArtstilCaseStudy.Revision4MigrationValue))
        {
            logger.LogInformation("Content revision {Revision}: no seeded migration result on {Slug}, kept as is.", ArtstilMigrationResultRevision, ArtstilCaseStudy.Slug);
            return;
        }

        // A new list (not an in-place edit) so EF sees the JSON column change.
        caseStudy.Results = caseStudy.Results
            .Select(x => x.Value == ArtstilCaseStudy.Revision4MigrationValue ? x with { Value = ArtstilCaseStudy.MigrationValue } : x)
            .ToList();
    }

    // The live link is added unless the admin already set one; the texts and results are only
    // rewritten while the case study still holds revision 4's seeded wording.
    private static async Task RefreshArtstilCaseStudyAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var caseStudy = await db.SiteCaseStudies.FirstOrDefaultAsync(x => x.Slug == ArtstilCaseStudy.Slug, cancellationToken);
        if (caseStudy is null)
        {
            logger.LogInformation("Content revision {Revision}: no case study {Slug}, nothing to refresh.", ArtstilLiveSiteRevision, ArtstilCaseStudy.Slug);
            return;
        }

        var url = string.IsNullOrWhiteSpace(caseStudy.Url) ? ArtstilCaseStudy.LiveUrl : caseStudy.Url;
        if (caseStudy.TaskEn == ArtstilCaseStudy.Revision4TaskEn && caseStudy.SolutionEn == ArtstilCaseStudy.Revision4SolutionEn)
        {
            ArtstilCaseStudy.ApplyContent(caseStudy);
        }
        else
        {
            logger.LogInformation("Content revision {Revision}: case study {Slug} was edited by the admin, only the link was added.", ArtstilLiveSiteRevision, ArtstilCaseStudy.Slug);
        }

        caseStudy.Url = url;
    }

    // A case study page links to a live site only: a link to one of our GitHub repositories is
    // dropped (the messenger gets its live demo instead); any other link the admin set is kept.
    private static async Task ReplaceRepositoryLinksAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var caseStudies = await db.SiteCaseStudies
            .Where(x => x.Url != null && x.Url.StartsWith(RepositoryLinkPrefix))
            .ToListAsync(cancellationToken);
        foreach (var caseStudy in caseStudies)
        {
            caseStudy.Url = caseStudy.Slug == RelaunchContent.MessengerSlug ? RelaunchContent.MessengerLiveUrl : null;
        }

        logger.LogInformation("Content revision {Revision}: {Count} repository link(s) replaced.", ProjectLinksRevision, caseStudies.Count);
    }

    // Rewritten only while DocMind still holds revision 11's seeded wording; admin edits are kept.
    private static async Task WidenDocMindSourcesAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var caseStudy = await db.SiteCaseStudies.FirstOrDefaultAsync(x => x.Slug == PythonCaseStudies.DocMindSlug, cancellationToken);
        if (caseStudy is null || !PythonCaseStudies.IsRevision11DocMind(caseStudy))
        {
            logger.LogInformation("Content revision {Revision}: DocMind missing or edited by the admin, kept as is.", DocMindSourcesRevision);
            return;
        }

        PythonCaseStudies.ApplyDocMindSources(caseStudy);
    }

    private const string RepositoryLinkPrefix = "https://github.com/pointbreak22/";

    // Appended after the admin's current case studies; one whose slug already exists is kept as is.
    private static async Task AddPythonCaseStudiesAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var sortOrder = await db.SiteCaseStudies.MaxAsync(x => (int?)x.SortOrder, cancellationToken) ?? 0;
        foreach (var caseStudy in PythonCaseStudies.Create())
        {
            if (await db.SiteCaseStudies.AnyAsync(x => x.Slug == caseStudy.Slug, cancellationToken))
            {
                logger.LogInformation("Content revision {Revision}: case study {Slug} already exists, kept as is.", PythonCaseStudiesRevision, caseStudy.Slug);
                continue;
            }

            caseStudy.Id = Guid.NewGuid();
            caseStudy.SortOrder = ++sortOrder;
            db.SiteCaseStudies.Add(caseStudy);
        }
    }

    // Only the seeded wording is replaced; a trust point the admin already reworded is kept as is.
    private static async Task RewordMvpTrustPointAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var points = await db.SiteTrustPoints.Where(x => x.LabelEn == "MVP launch in 3–6 weeks").ToListAsync(cancellationToken);
        foreach (var point in points)
        {
            point.LabelEn = MvpTrustPointEn;
            point.LabelRu = MvpTrustPointRu;
        }

        logger.LogInformation("Content revision {Revision}: {Count} MVP trust point(s) reworded.", MvpTrustPointRevision, points.Count);
    }

    private const string MvpTrustPointEn = "MVP on a tight timeline";
    private const string MvpTrustPointRu = "MVP в сжатые сроки";

    // Goes after the admin's current services; skipped if the admin already made one with this slug.
    private static async Task AddSupportServiceAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        if (await db.SiteServices.AnyAsync(x => x.Slug == SupportService.Slug, cancellationToken))
        {
            logger.LogInformation("Content revision {Revision}: service {Slug} already exists, kept as is.", SupportServiceRevision, SupportService.Slug);
            return;
        }

        var service = SupportService.Create();
        service.Id = Guid.NewGuid();
        service.SortOrder = (await db.SiteServices.MaxAsync(x => (int?)x.SortOrder, cancellationToken) ?? 0) + 1;
        db.SiteServices.Add(service);
    }

    // Go after the admin's current services; each is skipped if the admin already made one with its slug.
    private static async Task AddTelegramAndB2bServicesAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var sortOrder = await db.SiteServices.MaxAsync(x => (int?)x.SortOrder, cancellationToken) ?? 0;
        foreach (var service in TelegramAndB2bServices.Create())
        {
            if (await db.SiteServices.AnyAsync(x => x.Slug == service.Slug, cancellationToken))
            {
                logger.LogInformation("Content revision {Revision}: service {Slug} already exists, kept as is.", TelegramAndB2bServicesRevision, service.Slug);
                continue;
            }

            service.Id = Guid.NewGuid();
            service.SortOrder = ++sortOrder;
            db.SiteServices.Add(service);
        }
    }

    // Goes after the admin's current case studies; skipped if the admin already made one with this slug.
    private static async Task AddArtstilCaseStudyAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        if (await db.SiteCaseStudies.AnyAsync(x => x.Slug == ArtstilCaseStudy.Slug, cancellationToken))
        {
            logger.LogInformation("Content revision {Revision}: case study {Slug} already exists, kept as is.", ArtstilRevision, ArtstilCaseStudy.Slug);
            return;
        }

        var caseStudy = ArtstilCaseStudy.Create();
        caseStudy.Id = Guid.NewGuid();
        caseStudy.SortOrder = (await db.SiteCaseStudies.MaxAsync(x => (int?)x.SortOrder, cancellationToken) ?? 0) + 1;
        db.SiteCaseStudies.Add(caseStudy);
    }

    // Appends to whatever the Backend card holds now (the admin may have edited it) instead of
    // replacing it; skips entries already there, e.g. on a fresh DB seeded by revision 2.
    private static async Task AddBackendLanguagesAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var backend = await db.SiteTechStackAreas.FirstOrDefaultAsync(x => x.AreaEn == "Backend", cancellationToken);
        if (backend is null)
        {
            logger.LogInformation("Content revision {Revision}: no \"Backend\" tech stack area, nothing to add.", BackendLanguagesRevision);
            return;
        }

        backend.Technologies = [.. backend.Technologies, .. BackendLanguages.Where(x => !backend.Technologies.Contains(x))];
    }

    private static async Task ApplyRelaunchAsync(ApplicationDbContext db, ILogger logger, CancellationToken cancellationToken)
    {
        var trustPoints = await db.SiteTrustPoints.ToListAsync(cancellationToken);
        if (IsPristine(trustPoints.Select(x => x.LabelEn), OriginalTrustPoints))
        {
            db.SiteTrustPoints.RemoveRange(trustPoints);
            db.SiteTrustPoints.AddRange(WithNewIds(RelaunchContent.TrustPoints()));
        }
        else
        {
            logger.LogInformation("Content revision {Revision}: trust points were edited by the admin, kept as is.", RelaunchRevision);
        }

        var techStack = await db.SiteTechStackAreas.ToListAsync(cancellationToken);
        if (IsPristine(techStack.Select(x => x.AreaEn), OriginalTechStack))
        {
            db.SiteTechStackAreas.RemoveRange(techStack);
            db.SiteTechStackAreas.AddRange(WithNewIds(RelaunchContent.TechStack()));
        }
        else
        {
            logger.LogInformation("Content revision {Revision}: tech stack was edited by the admin, kept as is.", RelaunchRevision);
        }

        var services = await db.SiteServices.ToListAsync(cancellationToken);
        if (IsPristine(services.Select(x => x.TitleEn), OriginalServices))
        {
            db.SiteServices.RemoveRange(services);
            db.SiteServices.AddRange(WithNewIds(RelaunchContent.Services()));
        }
        else
        {
            logger.LogInformation("Content revision {Revision}: services were edited by the admin, only slugs were added.", RelaunchRevision);
            BackfillSlugs(services, x => x.Slug, (x, slug) => x.Slug = slug, x => x.TitleEn);
        }

        // Case studies were never seeded, so whatever is there is the admin's own — keep it all,
        // give it slugs, and add each relaunch case study whose slug isn't taken yet.
        var caseStudies = await db.SiteCaseStudies.ToListAsync(cancellationToken);
        BackfillSlugs(caseStudies, x => x.Slug, (x, slug) => x.Slug = slug, x => x.TitleEn);
        var takenSlugs = caseStudies.Select(x => x.Slug).ToHashSet();
        var nextSortOrder = caseStudies.Count == 0 ? 0 : caseStudies.Max(x => x.SortOrder);
        foreach (var caseStudy in WithNewIds(RelaunchContent.CaseStudies()).Where(x => !takenSlugs.Contains(x.Slug)))
        {
            caseStudy.SortOrder += nextSortOrder;
            db.SiteCaseStudies.Add(caseStudy);
        }

        if (!await db.SiteProcessSteps.AnyAsync(cancellationToken))
        {
            db.SiteProcessSteps.AddRange(
                new SiteProcessStep { Id = Guid.NewGuid(), SortOrder = 1, TitleEn = "Discovery & scope", TitleRu = "Анализ и ТЗ", DescriptionEn = "We break down the business problem and pin down requirements and boundaries.", DescriptionRu = "Разбираем задачу бизнеса, фиксируем требования и границы проекта." },
                new SiteProcessStep { Id = Guid.NewGuid(), SortOrder = 2, TitleEn = "Prototyping", TitleRu = "Прототипирование", DescriptionEn = "We put together the structure and interface, and align on them before development starts.", DescriptionRu = "Собираем структуру и интерфейс, согласовываем до начала разработки." },
                new SiteProcessStep { Id = Guid.NewGuid(), SortOrder = 3, TitleEn = "Development", TitleRu = "Разработка", DescriptionEn = "Backend and frontend move in parallel, in short iterations with demos.", DescriptionRu = "Параллельно ведём backend и frontend короткими итерациями с демо." },
                new SiteProcessStep { Id = Guid.NewGuid(), SortOrder = 4, TitleEn = "SEO setup & testing", TitleRu = "SEO-настройка и тестирование", DescriptionEn = "We configure indexing and structured data, and verify performance.", DescriptionRu = "Настраиваем индексацию, микроразметку и проверяем производительность." },
                new SiteProcessStep { Id = Guid.NewGuid(), SortOrder = 5, TitleEn = "Launch & support", TitleRu = "Релиз и поддержка", DescriptionEn = "We ship the project, hand over the source code, and stay reachable.", DescriptionRu = "Выкатываем проект, передаём исходники и остаёмся на связи." });
        }
    }

    private static bool IsPristine(IEnumerable<string> titles, HashSet<string> original) =>
        titles.All(original.Contains);

    private static List<T> WithNewIds<T>(List<T> items) where T : SiteContentEntity
    {
        foreach (var item in items) item.Id = Guid.NewGuid();
        return items;
    }

    private static void BackfillSlugs<T>(List<T> items, Func<T, string?> getSlug, Action<T, string> setSlug, Func<T, string> getTitle)
    {
        var taken = items.Select(getSlug).OfType<string>().Where(s => s.Length > 0).ToHashSet();
        foreach (var item in items.Where(x => string.IsNullOrEmpty(getSlug(x))))
        {
            var slug = UniqueSlug(Slugify(getTitle(item)), taken);
            taken.Add(slug);
            setSlug(item, slug);
        }
    }

    public static string Slugify(string text)
    {
        var slug = NonSlugChars().Replace(text.ToLowerInvariant(), "-").Trim('-');
        return slug.Length == 0 ? "item" : slug[..Math.Min(slug.Length, 80)].Trim('-');
    }

    private static string UniqueSlug(string slug, HashSet<string> taken)
    {
        var candidate = slug;
        for (var i = 2; taken.Contains(candidate); i++) candidate = $"{slug}-{i}";
        return candidate;
    }

    [GeneratedRegex("[^a-z0-9]+")]
    private static partial Regex NonSlugChars();
}
