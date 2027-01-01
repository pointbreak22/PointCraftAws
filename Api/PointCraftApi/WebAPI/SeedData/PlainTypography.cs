using Infrastructure.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace WebAPI.SeedData;

// Content revision 14: plainer punctuation in the English texts. The long dashes the seeded copy
// leaned on are replaced with commas, colons or brackets. Each pair is an exact fragment of the
// seeded wording, so a text the admin has rewritten simply doesn't match and is left as it is.
// Trust point labels and tech stack area names are not touched: the Romanian texts are keyed by them.
public static class PlainTypography
{
    private static readonly (string Old, string New)[] Fragments =
    [
        ("e exact document and page — so every statement can b",
         "e exact document and page, so every statement can b"),
        ("ng that finds exact terms — error codes, names, numb",
         "ng that finds exact terms: error codes, names, numb"),
        ("age and the original file — a PDF opens on the cited",
         "age and the original file: a PDF opens on the cited"),
        ("the provider is a setting — including a fully offlin",
         "the provider is a setting, including a fully offlin"),
        ("guage about its own data — documents, knowledge base",
         "guage about its own data (documents, knowledge base"),
        ("all transcripts, catalogs — and get answers that poi",
         "all transcripts, catalogs) and get answers that poi"),
        ("Everything after loading — chunking, hybrid search, reranking and cited answers — works on any text, so a ",
         "Everything after loading (chunking, hybrid search, reranking and cited answers) works on any text, so a "),
        ("ed totals across a table — sums, averages — are a job for SQL or an ",
         "ed totals across a table (sums, averages) are a job for SQL or an "),
        (" and give a plain answer — buy now, wait or neutral — with alerts in Telegram ",
         " and give a plain answer (buy now, wait or neutral) with alerts in Telegram "),
        ("pical error. Alert rules — target price, weekly drop, buy signal — send messages to Telegra",
         "pical error. Alert rules (target price, weekly drop, buy signal) send messages to Telegra"),
        (" rendering out of the box — search engines get fully",
         " rendering out of the box: search engines get fully"),
        ("c split into clear layers — easy to test, extend, an",
         "c split into clear layers: easy to test, extend, an"),
        ("Windows, macOS, and Linux — or a native Windows app ",
         "Windows, macOS, and Linux, or a native Windows app "),
        (" more than a set of pages: it's the rules your business runs on — who can see what, what h",
         " more than a set of pages. It's the rules your business runs on: who can see what, what h"),
        ("rn and idempotent sending — no lost or duplicated me",
         "rn and idempotent sending, no lost or duplicated me"),
        ("d them on proven patterns — an outbox with a backgro",
         "d them on proven patterns: an outbox with a backgro"),
        (" presence stored in Redis — so they keep working und",
         " presence stored in Redis, so they keep working und"),
        (", audio, and offline work — with a plugin architectu",
         ", audio, and offline work, with a plugin architectu"),
        ("lonia, Electron, or Tauri — one codebase for every O",
         "lonia, Electron, or Tauri: one codebase for every O"),
        ("thout rebuilding the host — the way VST plugins work",
         "thout rebuilding the host: the way VST plugins work"),
        ("ta, and report the result — on a schedule or on dema",
         "ta, and report the result, on a schedule or on dema"),
        ("tion starts with an audit — we extract the domain fr",
         "tion starts with an audit: we extract the domain fr"),
        ("hat the old system lacked — moderation, wallets, rea",
         "hat the old system lacked: moderation, wallets, rea"),
        ("xes ranked by impact, and — if you want — their implementation, wi",
         "xes ranked by impact, and, if you want, their implementation, wi"),
        ("d hosting on Azure or AWS — set up so releases are b",
         "d hosting on Azure or AWS: set up so releases are b"),
        ("), and for small projects — a single VM with Docker ",
         "), and for small projects: a single VM with Docker "),
        ("deo calls, and moderation — deployed in the cloud.",
         "deo calls, and moderation, deployed in the cloud."),
        ("to recipients via SignalR — so a reconnect never los",
         "to recipients via SignalR, so a reconnect never los"),
        ("ema and migration history — so business data can be ",
         "ema and migration history, so business data can be "),
        ("es, effects, export, MIDI — no UI), Msys.Synth (stri",
         "es, effects, export, MIDI, no UI), Msys.Synth (stri"),
        ("controls), and Msys.Shell — the Avalonia application",
         "controls), and Msys.Shell: the Avalonia application"),
        ("ents are separate plugins — guitar, piano, recorder,",
         "ents are separate plugins: guitar, piano, recorder,"),
        ("ted assembly context, and — in a group session — downloaded from the host",
         "ted assembly context, and, in a group session, downloaded from the host"),
        ("ck is reserved atomically — a conditional UPDATE inside a transaction — so two buyers can't purc",
         "ck is reserved atomically, a conditional UPDATE inside a transaction, so two buyers can't purc"),
        (" operator creates a task — which accounts, which scenario, which pace — and the platform splits ",
         " operator creates a task (which accounts, which scenario, which pace) and the platform splits "),
        ("tokens. The whole system — API, identity server, hea",
         "tokens. The whole system (API, identity server, hea"),
        ("ostgreSQL, and the client — runs in Docker Compose.",
         "ostgreSQL, and the client) runs in Docker Compose."),
        ("websites and web services — ours or built by others: fix bugs, keep them upda",
         "websites and web services, ours or built by others, to fix bugs, keep them upda"),
        (" has to watch all of that — otherwise problems surfa",
         " has to watch all of that: otherwise problems surfa"),
        ("ebase for iOS and Android — faster and cheaper than ",
         "ebase for iOS and Android: faster and cheaper than "),
        ("of documents and requests — built into your workflow",
         "of documents and requests: built into your workflow"),
        (" payments, and messengers — no more copying data by ",
         " payments, and messengers, no more copying data by "),    ];

    private static string Fix(string text)
    {
        foreach (var (old, @new) in Fragments)
            text = text.Replace(old, @new, StringComparison.Ordinal);
        return text;
    }

    private static List<string> Fix(List<string> items) => items.Select(Fix).ToList();

    public static async Task ApplyAsync(ApplicationDbContext db, ILogger logger, int revision, CancellationToken cancellationToken)
    {
        var changed = 0;

        foreach (var s in await db.SiteServices.ToListAsync(cancellationToken))
        {
            var before = (s.TitleEn, s.DescriptionEn, s.AudienceEn, s.BodyEn, string.Join('\n', s.FeaturesEn));
            s.TitleEn = Fix(s.TitleEn);
            s.DescriptionEn = Fix(s.DescriptionEn);
            s.AudienceEn = Fix(s.AudienceEn);
            s.BodyEn = Fix(s.BodyEn);
            s.FeaturesEn = Fix(s.FeaturesEn);
            if (before != (s.TitleEn, s.DescriptionEn, s.AudienceEn, s.BodyEn, string.Join('\n', s.FeaturesEn))) changed++;
        }

        foreach (var c in await db.SiteCaseStudies.ToListAsync(cancellationToken))
        {
            var before = (c.TitleEn, c.TaskEn, c.SolutionEn, c.BodyEn);
            c.TitleEn = Fix(c.TitleEn);
            c.TaskEn = Fix(c.TaskEn);
            c.SolutionEn = Fix(c.SolutionEn);
            c.BodyEn = Fix(c.BodyEn);
            if (before != (c.TitleEn, c.TaskEn, c.SolutionEn, c.BodyEn)) changed++;
        }

        foreach (var t in await db.SiteTechStackAreas.ToListAsync(cancellationToken))
        {
            var before = t.BenefitEn;
            t.BenefitEn = Fix(t.BenefitEn);
            if (before != t.BenefitEn) changed++;
        }

        foreach (var p in await db.SiteProcessSteps.ToListAsync(cancellationToken))
        {
            var before = (p.TitleEn, p.DescriptionEn);
            p.TitleEn = Fix(p.TitleEn);
            p.DescriptionEn = Fix(p.DescriptionEn);
            if (before != (p.TitleEn, p.DescriptionEn)) changed++;
        }

        logger.LogInformation("Content revision {Revision}: punctuation updated in {Count} items.", revision, changed);
    }
}
