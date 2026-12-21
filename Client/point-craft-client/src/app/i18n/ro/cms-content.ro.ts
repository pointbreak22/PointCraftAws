// Romanian versions of the admin-editable (CMS) content. The API has ru/en columns only and
// answers ?locale=ro in English, so ContentStore swaps these in on /ro pages. Keys: service slug,
// process step number, and the English trust point label / tech stack area name the API returns.
// Anything the admin adds later and isn't listed here stays in English on /ro.

export interface ServiceRo {
  title: string;
  description: string;
  features: string[];
  audience: string;
  body: string;
}

export const SERVICES_RO: Record<string, ServiceRo> = {
  'web-services': {
    title: 'Servicii web, SaaS și cabinete personale',
    description: 'Sisteme web cu logică de business complexă: cabinete personale, servicii interne, platforme B2B.',
    features: [
      'Model de acces pe roluri, panou de administrare și jurnal de acțiuni',
      'REST API cu documentație OpenAPI și integrări cu sisteme externe',
      'Autentificare: JWT, OAuth 2.0 / OpenID Connect, autentificare în doi pași',
      'Arhitectură cu rezervă pentru creștere: Clean Architecture + CQRS',
    ],
    audience: 'Produse SaaS, portaluri B2B, servicii interne ale companiilor',
    body: `Un serviciu web nu este un set de pagini, ci regulile după care funcționează afacerea: cine ce vede, ce se întâmplă după plată, prin ce statusuri trece o comandă. Începem cu aceste reguli și abia apoi alegem ecranele și tehnologiile.

Backend-ul îl construim pe .NET după Clean Architecture și CQRS: fiecare operație este o comandă sau o interogare separată, cu validare și teste proprii, așa că funcțiile noi nu le strică pe cele vechi. Frontend-ul — Angular sau React cu randare pe server, ca paginile publice să fie indexate de motoarele de căutare din prima zi.

Primiți codul sursă, documentația API, lansarea în Docker și CI/CD. Proiectul poate fi predat oricând echipei dumneavoastră — fără rescriere.`,
  },
  'marketplaces-ecommerce': {
    title: 'Marketplace-uri și magazine online',
    description: 'Magazine și platforme cu vânzători, care se clasează bine în căutare și sunt comode pentru cumpărător.',
    features: [
      'Catalog SSR cu filtre, fațete și sortare fără reîncărcare',
      'Coș, plasarea comenzii, rezervarea stocurilor și statusurile comenzilor',
      'Cabinete pentru vânzători, portofel intern, moderare, recenzii și ratinguri',
      'Primirea plăților, notificări în Telegram/email, sincronizare cu 1C',
    ],
    audience: 'Magazine online, comerț angro, marketplace-uri cu vânzători',
    body: `Un magazin online aduce bani când funcționează două lucruri: motoarele de căutare arată catalogul, iar cumpărătorul ajunge fără obstacole de la căutare la comanda plătită. De aceea fiecare catalog al nostru este randat pe server, are adrese lizibile, sitemap dinamic și date structurate pentru produse și recenzii.

În marketplace-uri, partea cea mai grea este între utilizatori: comanda trece de la cumpărător la vânzător, banii sunt blocați în portofelul intern și retrași după confirmare, platformele noi trec prin moderare, disputele ajung la administrator. Astfel de procese le proiectăm ca lanțuri explicite de statusuri, ca banii și statusurile să nu se despartă niciodată.

Stocurile sunt rezervate atomic la plasarea comenzii, notificările pleacă printr-o coadă de fundal cu reîncercări, iar panoul de administrare permite gestionarea catalogului fără programator.`,
  },
  'realtime-apps': {
    title: 'În timp real: chat-uri, notificări, apeluri video',
    description: 'Mesagerie, dashboard-uri live și chat-uri în serviciu, care se actualizează instantaneu pentru toți.',
    features: [
      'Mesaje, indicator de tastare și statusuri online pe SignalR / WebSockets',
      'Apeluri audio și video private și de grup pe WebRTC',
      'Outbox și trimitere idempotentă — mesajele nu se pierd și nu se dublează',
      'Scalare orizontală prin Redis și Azure SignalR Service',
    ],
    audience: 'Mesagerie, chat-uri de suport, marketplace-uri, servicii de colaborare',
    body: `Funcțiile în timp real arată simplu în demo și se strică în producție: conexiunea se întrerupe, mesajul pleacă de două ori, utilizatorul e online pe două dispozitive. Le construim pe modele verificate — outbox cu dispecer de fundal, chei de idempotență pentru fiecare trimitere, prezență în Redis — așa că funcționează sub sarcină reală.

Pentru mesaje, statusuri și notificări folosim SignalR, pentru apeluri audio și video — WebRTC, unde serverul răspunde doar de semnalizare. În cloud, hub-ul se scalează prin Azure SignalR Service sau Redis backplane.

Funcțiile în timp real pot fi un produs separat (mesagerie) sau un strat peste un serviciu existent: statusul comenzilor, chat între cumpărător și vânzător, dashboard-uri live pentru administratori.`,
  },
  'desktop-apps': {
    title: 'Aplicații desktop pentru Windows, macOS și Linux',
    description: 'Programe desktop pentru automatizare, lucru cu echipamente, sunet și date offline — cu plugin-uri, dacă e nevoie.',
    features: [
      'Interfață multiplatformă pe Avalonia, Electron sau Tauri — un singur cod pentru toate sistemele',
      'Aplicații Windows native pe WPF / WinForms / .NET MAUI',
      'Sisteme de plugin-uri, dispozitive MIDI, sunet cu latență mică, baze de date locale',
      'Actualizare automată, instalatoare și versiuni semnate',
    ],
    audience: 'Afaceri cu procese interne, echipamente sau lucru fără internet; produse software',
    body: `Nu tot trebuie să trăiască în browser. Când programul lucrează cu echipamente, fișiere locale, sunet sau trebuie să meargă fără internet, o aplicație desktop este mai rapidă și mai fiabilă decât orice pagină web.

Facem aplicații multiplatformă pe Avalonia (.NET) sau pe stack web în Electron/Tauri, iar aplicații Windows native — când contează integrarea profundă cu sistemul. Interfața este separată de logică (MVP/MVVM), așa că logica e acoperită de teste, iar interfața poate fi înlocuită fără rescriere.

Pentru produsele extensibile proiectăm o arhitectură cu plugin-uri: plugin-ul se compilează separat pe un contract stabil, se instalează dintr-un fișier, se încarcă într-un context izolat și funcționează în orice proiect fără recompilarea aplicației — ca plugin-urile VST din programele muzicale.`,
  },
  'automation-parsing': {
    title: 'Parsare, automatizare și integrări',
    description: 'Colectarea datelor de pe site-uri, automatizarea muncii de rutină în browser și conectarea sistemelor dumneavoastră între ele.',
    features: [
      'Parsarea și monitorizarea site-urilor cu Playwright, inclusiv a site-urilor JS complexe',
      'Cozi de sarcini cu reîncercări și program pe Hangfire + Redis',
      'Pool-uri de proxy, controlul ritmului cererilor și loguri live ale sarcinilor în panou',
      'Integrări: 1C, CRM, boți Telegram, gateway-uri de plată, API externe',
    ],
    audience: 'Monitorizarea prețurilor și concurenților, marketing, companii cu rutină manuală',
    body: `Dacă cineva din echipă mută ore întregi date între site-uri și tabele, această muncă poate fi automatizată. Facem servicii care deschid pagini într-un browser real, colectează sau introduc date și raportează rezultatul — după program sau la cerere.

Fiecare sarcină rulează ca job de fundal într-o coadă: poate fi pusă pe pauză, reluată după o eroare, distribuită pe proxy și urmărită în timp real în panou. Ritmul, limitele și alte setări se schimbă din panoul de administrare, fără o nouă versiune.

Aceeași abordare conectează sistemele care nu știu să comunice: 1C și site-ul, CRM-ul și mesageria, gateway-ul de plată și statusurile comenzilor.`,
  },
  'legacy-migration': {
    title: 'Migrarea și refactorizarea proiectelor legacy',
    description: 'Mutarea unui proiect vechi pe PHP/Laravel sau a unui monolit pe un stack modern, fără oprirea afacerii.',
    features: [
      'Audit al codului și al domeniului, plan de migrare pas cu pas',
      'Mutare pe .NET + Angular după Clean Architecture și CQRS',
      'Migrarea datelor cu păstrarea tuturor utilizatorilor, soldurilor și istoricului',
      'Teste unitare și de integrare pe o bază de date reală (Testcontainers)',
    ],
    audience: 'Proiecte greu de modificat, care merg încet sau depind de un singur dezvoltator',
    body: `Rescrierea de la zero a unui proiect funcțional este riscantă: în codul vechi sunt ani de reguli de business pe care nu le-a notat nimeni. De aceea migrarea începe cu un audit — extragem domeniul din codul și baza de date existente și îl mutăm pe module.

Noua versiune se construiește pe .NET și Angular după Clean Architecture: fiecare modul are limite clare, comenzile și interogările sunt acoperite de teste unitare, iar fluxul HTTP este verificat pe un PostgreSQL real într-un container. Pe parcurs adăugăm ce lipsea vechiului sistem — moderare, portofele, notificări în timp real, controlul corect al accesului.

Datele se mută fizic, nu prin „șterge și creează din nou”: utilizatorii, soldurile și istoricul se păstrează byte cu byte și sunt verificate după comutare.`,
  },
  'seo-performance': {
    title: 'Audit SEO și accelerarea site-ului',
    description: 'Găsim ce împiedică site-ul să crească în căutare și corectăm la nivel de cod.',
    features: [
      'Auditul și optimizarea Core Web Vitals (LCP, INP, CLS)',
      'Trecerea paginilor SPA pe SSR/prerandare, ca să fie indexate',
      'Date structurate Schema.org, hreflang, canonical, sitemap dinamic',
      'Configurarea Google Search Console, plan de îmbunătățiri prioritare',
    ],
    audience: 'Site-uri funcționale cu trafic în scădere, SPA-uri pe care motoarele de căutare nu le văd',
    body: `Majoritatea problemelor SEO ale site-urilor moderne sunt tehnice: paginile se randează doar în browser și robotul vede un șablon gol, toate limbile trăiesc la aceeași adresă, sitemap-ul e învechit, pagina devine funcțională după patru secunde.

Verificăm site-ul așa cum îl vede robotul de căutare și eliminăm cauzele în cod: adăugăm randare pe server sau prerandare, configurăm canonical și hreflang, generăm sitemap-ul din baza de date, adăugăm date structurate pentru organizație, servicii, produse și FAQ.

Rezultatul — o listă de îmbunătățiri după impact și, la nevoie, implementarea lor, cu metrici „înainte/după” din PageSpeed și Search Console.`,
  },
  'devops-cloud': {
    title: 'DevOps, lansare și cloud',
    description: 'Docker, CI/CD și hosting în Azure sau AWS — configurate astfel încât lansările să fie plictisitoare.',
    features: [
      'Docker / Docker Compose pentru fiecare mediu',
      'CI/CD pe GitHub Actions sau Azure Pipelines: build, teste, lansare',
      'Azure (App Service, Blob, Key Vault, SignalR) și AWS (EC2, S3)',
      'HTTPS, backup-uri, păstrarea secretelor, loguri și alerte de erori în Telegram',
    ],
    audience: 'Proiecte lansate manual; startup-uri care se pregătesc de creștere',
    body: `Dacă o lansare înseamnă că cineva intră pe server prin SSH și execută manual comenzi, fiecare lansare e un risc. Împachetăm proiectul în containere și configurăm un flux: un push în ramura principală construiește imaginile, rulează testele și actualizează singur serverul.

Lucrăm cu Azure (App Service, Blob Storage, Key Vault, Azure SignalR, Application Insights) și AWS (EC2, S3), iar pentru proiectele mici — o mașină virtuală cu Docker Compose și Caddy cu HTTPS automat, ceea ce ține costul hostingului aproape de zero.

Secretele sunt păstrate în afara repository-ului, baza de date are backup după program, iar erorile vin în Telegram înainte să le observe utilizatorii.`,
  },
  'support-maintenance': {
    title: 'Suport tehnic și dezvoltarea site-ului',
    description: 'Preluăm în mentenanță site-uri și servicii — ale noastre și ale altora: corectăm erori, actualizăm, urmărim disponibilitatea și îmbunătățim pentru sarcinile afacerii.',
    features: [
      'Monitorizarea disponibilității și erorilor, backup-uri',
      'Actualizarea dependențelor, framework-urilor și închiderea vulnerabilităților',
      'Corectarea erorilor și mici îmbunătățiri la cerere',
      'Accelerare, corecturi SEO și funcții noi',
    ],
    audience: 'Companii cu un site sau serviciu funcțional, fără dezvoltator propriu',
    body: `Site-ul aduce bani doar cât timp funcționează: formularele trimit cereri, plata trece, paginile se deschid repede, iar catalogul e actual. După lansare, cineva trebuie să urmărească toate acestea — altfel problemele se află când clienții deja pleacă.

Configurăm monitorizarea disponibilității și erorilor, backup-uri regulate și actualizări ale framework-ului, bibliotecilor și serverului, ca vulnerabilitățile cunoscute să fie închise înainte să fie exploatate. Erorile și corecturile mici le rezolvăm la cerere, iar îmbunătățirile mari le planificăm ca etape separate.

Dacă proiectul a fost făcut de altă echipă, începem cu un audit: cod, hosting, accese și puncte slabe. Primiți lista a ceea ce trebuie corectat mai întâi. Accesele la cod, hosting și domeniu rămân la dumneavoastră, iar fiecare modificare se vede în repository.`,
  },
  'telegram-bots': {
    title: 'Boți Telegram și Mini Apps',
    description: 'Facem boți Telegram și Mini Apps pentru afaceri: programări și comenzi, plăți, notificări pentru manager, mesaje în masă și cabinet personal direct în Telegram.',
    features: [
      'Boți pentru programări, comenzi, cereri și suportul clienților',
      'Mini Apps: catalog, coș, programări și cabinet personal în Telegram',
      'Plăți în Telegram, notificări pentru manager și mesaje în masă',
      'Conectare la CRM-ul, 1C, Google Sheets sau site-ul dumneavoastră',
    ],
    audience: 'Magazine, servicii cu programare, școli și companii ai căror clienți le scriu deja în Telegram',
    body: `Clienții dumneavoastră au deja Telegram deschis, așa că un bot sau un Mini App le permite să se programeze, să comande sau să plătească fără a instala o aplicație și fără înregistrare pe site. Pentru afacere înseamnă mai puține apeluri și mesaje de procesat manual: cererile vin în același format și nu se pierd.

Botul funcționează prin butoane și mesaje: primește cereri și programări, răspunde la întrebări frecvente, trimite statusul comenzilor, mementouri și mesaje în masă, anunță managerul în chatul de lucru. Un Mini App este o aplicație web completă în Telegram: catalog cu fotografii și filtre, coș, calendar de programări sau cabinet personal, cu autentificare prin contul Telegram. Deseori le facem împreună: botul aduce clientul și trimite notificări, iar Mini App oferă interfața comodă.

Conectăm botul la ce folosiți deja: comenzile și cererile ajung în CRM, 1C sau Google Sheets, plata trece prin furnizori care lucrează cu Telegram, iar produsele și prețurile se preiau din catalogul dumneavoastră. Primiți un panou de administrare pentru texte, produse și mesaje în masă, codul sursă și toate accesele.`,
  },
  'b2b-portal': {
    title: 'Portal B2B pentru clienți angro și dealeri',
    description: 'Cabinet personal pentru clienții angro și dealeri: prețuri și reduceri proprii, comenzi online, stocuri, documente și integrare cu 1C și CRM.',
    features: [
      'Prețuri, reduceri și condiții individuale pentru fiecare client',
      'Comenzi online: catalog, stocuri în depozit, repetarea comenzii, statusuri',
      'Documente: facturi, avize de expediție, acte de verificare, datorii',
      'Integrare cu 1C, CRM și depozitul, roluri pentru manageri și dealeri',
    ],
    audience: 'Producători, distribuitori și companii angro care primesc comenzi la telefon, pe e-mail și în mesagerie',
    body: `În comerțul angro comenzile vin încă des la telefon, pe e-mail și în mesagerie: managerul verifică stocurile, caută prețul pentru acest client, reintroduce comanda în sistemul contabil și trimite manual documentele. E lent, duce la greșeli și depinde de faptul dacă managerul e la locul de muncă.

Portalul B2B îi oferă fiecărui client cabinetul său. Vede catalogul cu prețurile și reducerile sale, stocurile actuale și termenele de livrare, plasează o comandă sau o repetă pe cea anterioară și îi urmărește statusul. Facturile, avizele, actele de verificare și datoriile sunt mereu la îndemână — managerul nu mai trebuie să le trimită la cerere.

Portalul se construiește în jurul integrării cu sistemele dumneavoastră: produsele, prețurile, stocurile și contrapărțile vin din 1C, iar comenzile se întorc imediat în el; CRM-ul, depozitul și alte servicii le conectăm prin API. Configurăm roluri pentru clienți, angajații lor, dealeri și managerii dumneavoastră, lansăm prima versiune cu ce e mai important și o dezvoltăm după feedback-ul clienților.`,
  },
};

/** Keyed by step number (SortOrder). */
export const PROCESS_STEPS_RO: Record<number, { title: string; description: string }> = {
  1: { title: 'Analiză și caiet de sarcini', description: 'Analizăm sarcina afacerii, fixăm cerințele și limitele proiectului.' },
  2: { title: 'Prototipare', description: 'Construim structura și interfața și le agreăm înainte de dezvoltare.' },
  3: { title: 'Dezvoltare', description: 'Lucrăm în paralel la backend și frontend, în iterații scurte cu demo-uri.' },
  4: { title: 'Configurare SEO și testare', description: 'Configurăm indexarea, datele structurate și verificăm performanța.' },
  5: { title: 'Lansare și suport', description: 'Lansăm proiectul, predăm sursele și rămânem în legătură.' },
};

/** Keyed by the English label the API returns. */
export const TRUST_POINTS_RO: Record<string, string> = {
  'Clean Architecture, CQRS and automated tests': 'Clean Architecture, CQRS și teste automate',
  'SSR and SEO setup out of the box': 'SSR și configurare SEO incluse',
  'Real-time: chat, notifications, calls': 'În timp real: chat-uri, notificări, apeluri',
  'MVP on a tight timeline': 'MVP în termene scurte',
};

/** Keyed by the English area name the API returns. */
export const TECH_STACK_RO: Record<string, { area: string; benefit: string }> = {
  Frontend: { area: 'Frontend', benefit: 'Randare pe server inclusă — motoarele de căutare primesc HTML gata făcut și indexează site-ul mai repede.' },
  Backend: { area: 'Backend', benefit: 'Logica de business e împărțită pe straturi — ușor de testat, extins și predat altei echipe.' },
  'Real-time & background jobs': {
    area: 'Timp real și sarcini de fundal',
    benefit: 'Mesaje instantanee, statusuri live și apeluri; munca grea merge în cozi și nu încetinește site-ul.',
  },
  Desktop: { area: 'Desktop', benefit: 'Un singur cod pentru Windows, macOS și Linux — sau o aplicație Windows nativă când contează integrarea profundă cu sistemul.' },
  'Data & cache': { area: 'Date și cache', benefit: 'Stocare fiabilă, migrări versionate și răspuns rapid chiar și la trafic mare.' },
  'DevOps & cloud': { area: 'DevOps și cloud', benefit: 'Fiecare push se lansează singur: containere, CI/CD, HTTPS și backup-uri configurate din prima zi.' },
  Mobile: {
    area: 'Aplicații mobile',
    benefit: 'O singură aplicație pentru iOS și Android din cod comun — mai rapid și mai ieftin decât două native; PWA, dacă magazinele de aplicații nu sunt necesare.',
  },
  'AI & automation': {
    area: 'AI și automatizare',
    benefit: 'Chatboți, căutare în baza de cunoștințe, procesarea automată a documentelor și cererilor — AI-ul se integrează direct în procesele dumneavoastră.',
  },
  Integrations: { area: 'Integrări', benefit: 'Site-ul este conectat cu 1C, CRM, plățile online și mesageria — datele nu mai trebuie mutate manual.' },
};
