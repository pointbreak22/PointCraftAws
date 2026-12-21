using Domain.Entities;

namespace WebAPI.SeedData;

// Two Python case studies — DocMind (RAG over documents) and PriceRadar (price tracking with ML
// forecasts) — added by content revision 11 after the admin's current case studies (see
// ContentSeeder). Each is skipped if a case study with its slug already exists.
public static class PythonCaseStudies
{
    public const string DocMindSlug = "docmind-rag-assistant";
    public const string PriceRadarSlug = "priceradar-price-forecasting";

    public static IReadOnlyList<SiteCaseStudy> Create() => [DocMind(), PriceRadar()];

    private static SiteCaseStudy DocMind() => new()
    {
        Slug = DocMindSlug,
        TitleEn = "DocMind: an AI assistant that answers from your documents",
        TitleRu = "DocMind: ИИ-ассистент, который отвечает по вашим документам",
        TaskEn = "Let a team ask questions in plain language about its own PDF, Word and Markdown files and get answers that point to the exact document and page — so every statement can be checked.",
        TaskRu = "Дать команде задавать вопросы обычным языком по своим PDF, Word и Markdown-файлам и получать ответы со ссылкой на конкретный документ и страницу, чтобы каждое утверждение можно было проверить.",
        SolutionEn = "A RAG service in Python: FastAPI with streaming answers, hybrid search in Qdrant (embeddings + BM25), a swappable LLM (Claude, OpenRouter, a local model via Ollama) and a web interface written in pure Python with Reflex.",
        SolutionRu = "RAG-сервис на Python: FastAPI с потоковыми ответами, гибридный поиск в Qdrant (эмбеддинги + BM25), сменная LLM (Claude, OpenRouter, локальная модель через Ollama) и веб-интерфейс на чистом Python на Reflex.",
        BodyEn = """
            Uploaded files are split into overlapping chunks and stored in Qdrant with two vectors each: a dense multilingual embedding that finds paraphrases, and a sparse BM25 vector with Russian and English stemming that finds exact terms — error codes, names, numbers. Both searches run in one Qdrant request and their rankings are merged with Reciprocal Rank Fusion; an optional cross-encoder re-scores the top results. Because the embeddings are multilingual, a question in Russian finds the answer in English documents and vice versa.

            The model only sees the retrieved fragments, numbered as sources, and has to cite them as [1], [2]. In the interface every citation opens the passage and the original file — a PDF opens on the cited page. Answers stream token by token over Server-Sent Events; follow-up questions like "and for sick leave?" are searched together with the previous one. Document text goes into delimited blocks that the model treats as data, which protects against prompt injection from the files.

            Chats are separate sessions with their own documents, history and search settings, stored in SQLite so they survive a restart; re-uploading a file replaces its old fragments. The LLM, embedder and reranker are small interfaces, so the provider is a setting — including a fully offline mode for demos and tests. Quality is measured, not guessed: a labelled question set reports hit rate and MRR for each search mode, and RAGAS scores answer faithfulness. CI runs linting, type checks, tests and the evaluation, and the whole stack starts with Docker Compose.
            """,
        BodyRu = """
            Загруженные файлы режутся на фрагменты с перекрытием и сохраняются в Qdrant с двумя векторами: плотным мультиязычным эмбеддингом, который находит перефразировки, и разреженным BM25 со стеммингом для русского и английского, который находит точные термины — коды ошибок, имена, числа. Оба поиска выполняются одним запросом к Qdrant, а их выдачи объединяются через Reciprocal Rank Fusion; при необходимости кросс-энкодер пересортировывает лучшие результаты. Эмбеддинги мультиязычные, поэтому вопрос на русском находит ответ в английских документах и наоборот.

            Модель видит только найденные фрагменты, пронумерованные как источники, и обязана ссылаться на них — [1], [2]. В интерфейсе каждая ссылка раскрывает фрагмент и открывает исходный файл, PDF — сразу на нужной странице. Ответ приходит по мере генерации через Server-Sent Events; уточняющие вопросы вроде «а для больничного?» ищутся вместе с предыдущим. Текст документов передаётся в отдельных блоках, которые модель считает данными, — это защищает от prompt injection из файлов.

            Чаты — отдельные сессии со своими документами, историей и настройками поиска; они хранятся в SQLite и переживают перезапуск, а повторная загрузка файла заменяет его старые фрагменты. LLM, эмбеддер и реранкер — небольшие интерфейсы, поэтому провайдер меняется настройкой, вплоть до полностью офлайн-режима для демо и тестов. Качество измеряется, а не угадывается: размеченный набор вопросов считает hit rate и MRR для каждого режима поиска, а RAGAS оценивает достоверность ответов. CI прогоняет линтер, проверку типов, тесты и оценку качества, а весь стек поднимается через Docker Compose.
            """,
        Stack = ["Python", "FastAPI", "Qdrant", "sentence-transformers", "BM25", "Claude API", "OpenRouter / Ollama", "Reflex", "SQLite", "pytest", "Docker"],
        ServiceSlugs = ["web-services", "automation-parsing"],
        Results =
        [
            new("Search", "Поиск", "Hybrid"),
            new("LLM providers", "Провайдера LLM", "4"),
            new("Automated tests", "Автотестов", "50+"),
        ],
    };

    // Revision 12: the same system, described by what it can read rather than only "documents".
    // The pipeline is source-agnostic — any text source is one more loader in front of the same
    // chunking, hybrid search and cited answers.
    public static bool IsRevision11DocMind(SiteCaseStudy caseStudy)
    {
        var seed = DocMind();
        return caseStudy.TitleEn == seed.TitleEn && caseStudy.TaskEn == seed.TaskEn && caseStudy.BodyEn == seed.BodyEn
            && caseStudy.TitleRu == seed.TitleRu && caseStudy.TaskRu == seed.TaskRu && caseStudy.BodyRu == seed.BodyRu;
    }

    public static void ApplyDocMindSources(SiteCaseStudy caseStudy)
    {
        caseStudy.TitleEn = "DocMind: an AI assistant that answers from your data";
        caseStudy.TitleRu = "DocMind: ИИ-ассистент, который отвечает по вашим данным";
        caseStudy.TaskEn = "Let a team ask questions in plain language about its own data — documents, knowledge base, correspondence, call transcripts, catalogs — and get answers that point to the exact source, so every statement can be checked.";
        caseStudy.TaskRu = "Дать команде задавать вопросы обычным языком по своим данным — документам, базе знаний, переписке, расшифровкам звонков, каталогам — и получать ответы со ссылкой на конкретный источник, чтобы каждое утверждение можно было проверить.";
        caseStudy.BodyEn = DocMind().BodyEn.TrimEnd() + "\n\n" + SourcesParagraphEn;
        caseStudy.BodyRu = DocMind().BodyRu.TrimEnd() + "\n\n" + SourcesParagraphRu;
    }

    private const string SourcesParagraphEn =
        "Documents are just the first source. Everything after loading — chunking, hybrid search, reranking and cited answers — works on any text, so a new source is one more loader: website and knowledge-base pages (Notion, Confluence), exported email and Telegram or Slack chats, support tickets, call and meeting recordings transcribed with Whisper, scans and photos through OCR, product catalogs and price lists from CSV or Excel, code and API docs. Questions that need totals across a table — sums, averages — are a job for SQL or an agent, not for retrieval.";

    private const string SourcesParagraphRu =
        "Документы — только первый источник. Всё, что идёт после загрузки, — нарезка, гибридный поиск, реранкинг и ответы со ссылками — работает с любым текстом, поэтому новый источник — это ещё один загрузчик: страницы сайта и базы знаний (Notion, Confluence), экспорт почты и чатов Telegram или Slack, тикеты поддержки, записи звонков и встреч с расшифровкой через Whisper, сканы и фото через OCR, каталоги и прайсы из CSV или Excel, код и документация API. Вопросы, где нужно посчитать итог по таблице — суммы, средние, — задача для SQL или агента, а не для поиска.";

    private static SiteCaseStudy PriceRadar() => new()
    {
        Slug = PriceRadarSlug,
        TitleEn = "PriceRadar: price tracking with ML forecasts and Telegram alerts",
        TitleRu = "PriceRadar: мониторинг цен с ML-прогнозом и уведомлениями в Telegram",
        TaskEn = "Track product prices on marketplaces, forecast where they are heading and give a plain answer — buy now, wait or neutral — with alerts in Telegram instead of charts nobody checks.",
        TaskRu = "Отслеживать цены товаров на маркетплейсах, прогнозировать, куда они пойдут, и давать понятный ответ — покупать сейчас, подождать или без разницы — с уведомлениями в Telegram, а не графиками, которые никто не смотрит.",
        SolutionEn = "A data pipeline in Python: scheduled collection, cleaning with pandas, a 14-day gradient boosting forecast in scikit-learn checked against a baseline, a buy/wait advisor, FastAPI, a Telegram bot and a Reflex dashboard.",
        SolutionRu = "Конвейер данных на Python: сбор по расписанию, очистка в pandas, прогноз на 14 дней градиентным бустингом в scikit-learn с проверкой против базовой модели, советник «покупать/ждать», FastAPI, Telegram-бот и дашборд на Reflex.",
        BodyEn = """
            Prices are collected on a schedule into a database as raw readings. Cleaning in pandas removes what real scraping produces: zero prices, tenfold parsing typos, duplicates, out-of-stock readings and outliers far from the rolling median; short gaps are interpolated, long outages are left empty instead of invented. The result is a clean daily series per product.

            The forecast is honest about its own accuracy. A gradient boosting model predicts the price relative to its 28-day mean from lags, rolling statistics, the day of the week and the time since the last promo, 14 days ahead. On every request it is backtested on several past cut-offs against a seasonal-naive baseline and used only if it wins; the band on the chart comes from those real backtest errors. On unseen data the model's error over a 14-day horizon is 7.6% against 8.5% for the baseline.

            The advisor combines where today's price sits in its 90-day range with the forecast minimum, and says "wait" only when the expected drop is larger than the model's typical error. Alert rules — target price, weekly drop, buy signal — send messages to Telegram, and the bot answers commands without needing a public URL. The scraper is polite (robots.txt, pauses, an honest User-Agent), and a built-in marketplace simulator with weekly cycles, promos and Black Friday lets the whole system run without scraping anything. FastAPI serves the data, the dashboard is written in pure Python with Reflex, and everything runs in Docker Compose.
            """,
        BodyRu = """
            Цены собираются по расписанию в базу как сырые замеры. Очистка в pandas убирает то, что даёт настоящий парсинг: нулевые цены, ошибки парсинга в десять раз, дубли, замеры «нет в наличии» и выбросы далеко от скользящей медианы; короткие пропуски интерполируются, а длинные простои остаются пустыми, а не выдумываются. На выходе — чистый дневной ряд по каждому товару.

            Прогноз честен насчёт своей точности. Градиентный бустинг предсказывает цену относительно её 28-дневного среднего по лагам, скользящим статистикам, дню недели и времени с последней акции — на 14 дней вперёд. При каждом запросе модель проверяется на нескольких прошлых точках против сезонной наивной модели и используется, только если выигрывает; коридор на графике строится по реальным ошибкам этой проверки. На новых данных ошибка модели на горизонте 14 дней — 7,6% против 8,5% у базовой.

            Советник сопоставляет, где сегодняшняя цена находится в своём 90-дневном диапазоне, с минимумом прогноза и говорит «подождать», только когда ожидаемое снижение больше типичной ошибки модели. Правила уведомлений — целевая цена, падение за неделю, сигнал «покупать» — отправляют сообщения в Telegram, а бот отвечает на команды без публичного адреса. Парсер вежливый (robots.txt, паузы, честный User-Agent), а встроенный симулятор маркетплейса с недельными циклами, акциями и «чёрной пятницей» позволяет запускать всю систему без парсинга. Данные отдаёт FastAPI, дашборд написан на чистом Python на Reflex, всё запускается в Docker Compose.
            """,
        Stack = ["Python", "pandas", "scikit-learn", "FastAPI", "SQLAlchemy", "BeautifulSoup", "Telegram Bot API", "Reflex", "pytest", "Docker"],
        ServiceSlugs = ["automation-parsing", "web-services"],
        Results =
        [
            new("Forecast error (MAPE)", "Ошибка прогноза (MAPE)", "7.6%"),
            new("Forecast horizon, days", "Горизонт прогноза, дней", "14"),
            new("Automated tests", "Автотестов", "30+"),
        ],
    };
}
