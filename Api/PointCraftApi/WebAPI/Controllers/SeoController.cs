using System.Xml.Linq;
using Domain.Entities;
using Domain.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebAPI.Controllers;

// sitemap.xml built from the CMS, so a service or case study the admin adds shows up in it
// right away. Crawlers fetch it at /sitemap.xml, which the client's Express server
// (src/server.ts) proxies here. Every page exists in two locales (Russian at the root, English
// under /en) and each <url> lists both as xhtml:link alternates so search engines pair them up.
[Route("api/seo")]
[ApiController]
[AllowAnonymous]
public class SeoController(
    IConfiguration configuration,
    IContentRepository<SiteService> services,
    IContentRepository<SiteCaseStudy> caseStudies)
    : ControllerBase
{
    private static readonly XNamespace Sitemap = "http://www.sitemaps.org/schemas/sitemap/0.9";
    private static readonly XNamespace Xhtml = "http://www.w3.org/1999/xhtml";
    private static readonly XNamespace Image = "http://www.google.com/schemas/sitemap-image/1.1";

    // Case study pictures (public/img/projects/<slug>/cover.webp, 1.webp…), static in the client
    // (src/app/i18n/case-media.ts) — keep the screenshot counts in sync with it.
    private static readonly Dictionary<string, int> ProjectScreenshotCounts = new()
    {
        ["realtime-messenger"] = 5,
        ["seo-link-marketplace"] = 5,
        ["msys-music-workstation"] = 7,
        ["wholesale-ecommerce-store"] = 5,
        ["browser-automation-platform"] = 2,
        ["artstil-advertising-store"] = 5,
        ["docmind-rag-assistant"] = 4,
        ["priceradar-price-forecasting"] = 4,
    };

    // "Projects I can take on at any moment" (/ideas/:slug). Their content is static in the
    // client (src/app/i18n/project-ideas.ts), not in the CMS — keep this list in sync with it.
    private static readonly string[] IdeaSlugs =
    [
        "telegram-mini-app",
        "ai-assistant",
        "online-booking",
        "custom-crm",
        "1c-crm-integration",
        "marketplace-seller-analytics",
        "client-portal",
        "price-monitoring",
        "inventory-management",
        "business-dashboard",
    ];

    // Blog articles (/blog/:slug), static in the client (src/app/i18n/blog-posts.ts) — keep in sync.
    private static readonly string[] BlogSlugs =
    [
        "online-store-subscription-vs-custom",
        "competitor-price-parser-bitrix",
        "online-store-development-cost",
        "how-to-write-technical-specification",
        "how-to-choose-developer",
        "1c-website-marketplace-integration",
        "telegram-bot-development-cost",
        "how-to-build-mvp",
        "website-builder-vs-custom-website",
        "custom-crm-vs-ready-made",
    ];

    // Design section (/design/:slug), static in the client (src/app/i18n/design-services.ts) — keep in sync.
    private static readonly string[] DesignSlugs =
    [
        "graphic-design",
        "web-design",
        "ui-ux-design",
        "logo-branding",
        "marketplace-design",
        "social-media-design",
        "presentation-design",
        "packaging-design",
    ];

    // Design portfolio on /design (public/img/design-portfolio/<slug>/cover.webp, 1.webp…), static in
    // the client (src/app/i18n/design-portfolio.ts) — keep the shot counts in sync with it.
    private static readonly Dictionary<string, int> DesignPortfolioImageCounts = new()
    {
        ["grido-coffee-to-go"] = 20,
        ["trailpeak-banner"] = 1,
        ["vector-emblems"] = 2,
        ["art-supplies-pattern"] = 1,
        ["decorative-lettering"] = 2,
        ["minimal-art"] = 3,
    };

    [HttpGet("sitemap.xml")]
    public async Task<IActionResult> GetSitemap(CancellationToken cancellationToken)
    {
        var baseUrl = (configuration["Site:BaseUrl"] ?? "https://pointbreakvexforge.com").TrimEnd('/');

        var paths = new List<(string Path, string Priority)> { ("/", "1.0") };
        paths.AddRange((await services.GetAllAsync(cancellationToken))
            .Where(x => x.Slug.Length > 0)
            .Select(x => ($"/services/{x.Slug}", "0.8")));
        paths.AddRange((await caseStudies.GetAllAsync(cancellationToken))
            .Where(x => x.Slug.Length > 0)
            .Select(x => ($"/projects/{x.Slug}", "0.7")));
        paths.AddRange(IdeaSlugs.Select(slug => ($"/ideas/{slug}", "0.7")));
        paths.Add(("/design", "0.9"));
        paths.AddRange(DesignSlugs.Select(slug => ($"/design/{slug}", "0.8")));
        paths.Add(("/prices", "0.8"));
        paths.Add(("/blog", "0.6"));
        paths.AddRange(BlogSlugs.Select(slug => ($"/blog/{slug}", "0.7")));

        var urlset = new XElement(Sitemap + "urlset",
            new XAttribute(XNamespace.Xmlns + "xhtml", Xhtml),
            new XAttribute(XNamespace.Xmlns + "image", Image),
            paths.SelectMany(page => LocalesOf(page.Path).Select(locale => new XElement(Sitemap + "url",
                new XElement(Sitemap + "loc", baseUrl + Localize(page.Path, locale)),
                new XElement(Sitemap + "changefreq", "weekly"),
                new XElement(Sitemap + "priority", page.Priority),
                LocalesOf(page.Path).Select(alternate => Alternate(alternate, baseUrl + Localize(page.Path, alternate))),
                Alternate("x-default", baseUrl + Localize(page.Path, "ru")),
                ProjectImages(baseUrl, page.Path),
                DesignPortfolioImages(baseUrl, page.Path)))));

        return Content("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" + urlset, "application/xml; charset=utf-8");
    }

    private static IEnumerable<XElement> ProjectImages(string baseUrl, string path)
    {
        const string prefix = "/projects/";
        if (!path.StartsWith(prefix) || !ProjectScreenshotCounts.TryGetValue(path[prefix.Length..], out var count))
            return [];

        var folder = $"{baseUrl}/img/projects/{path[prefix.Length..]}/";
        return new[] { "cover.webp" }
            .Concat(Enumerable.Range(1, count).Select(i => $"{i}.webp"))
            .Select(file => new XElement(Image + "image", new XElement(Image + "loc", folder + file)));
    }

    private static IEnumerable<XElement> DesignPortfolioImages(string baseUrl, string path)
    {
        if (path != "/design")
            return [];

        return DesignPortfolioImageCounts.SelectMany(work => new[] { "cover.webp" }
                .Concat(Enumerable.Range(1, work.Value).Select(i => $"{i}.webp"))
                .Select(file => $"{baseUrl}/img/design-portfolio/{work.Key}/{file}"))
            .Select(loc => new XElement(Image + "image", new XElement(Image + "loc", loc)));
    }

    private static string Localize(string path, string locale) =>
        locale == "ru" ? path : path == "/" ? "/" + locale : "/" + locale + path;

    // Romanian (/ro) covers the main pages only; the blog and case studies are ru/en
    // (keep in sync with hasRomanian in the client's shared/locale-path.ts).
    private static string[] LocalesOf(string path) =>
        path == "/blog" || path.StartsWith("/blog/") || path.StartsWith("/projects/") ? new[] { "ru", "en" } : new[] { "ru", "en", "ro" };

    private static XElement Alternate(string hreflang, string href) =>
        new(Xhtml + "link", new XAttribute("rel", "alternate"), new XAttribute("hreflang", hreflang), new XAttribute("href", href));
}
