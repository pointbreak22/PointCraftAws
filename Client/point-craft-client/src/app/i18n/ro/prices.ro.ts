// Romanian texts for the price list (i18n/prices.ts), keyed by group and item id.

export const PRICE_GROUPS_RO: Record<string, { title: string; note: string }> = {
  development: { title: 'Dezvoltare la comandă', note: 'Cod propriu pe .NET, Angular, Python și PostgreSQL sau un site rapid pe WordPress și Tilda.' },
  automation: { title: 'Boți, parsare și automatizare', note: 'Preiau rutina: colectează date, răspund clienților, conectează serviciile dumneavoastră.' },
  ai: { title: 'Integrare AI', note: 'Modele de limbaj în produsul dumneavoastră: în cloud (Claude, OpenAI, Gemini) sau locale, pe serverul dumneavoastră.' },
  ops: { title: 'SEO, DevOps și suport', note: 'Pentru site-uri și servicii care funcționează deja.' },
  design: { title: 'Design', note: 'Separat sau împreună cu dezvoltarea.' },
};

export const PRICE_ITEMS_RO: Record<string, { title: string; includes: string }> = {
  landing: {
    title: 'Landing page la cheie',
    includes: 'Site cu o singură pagină pentru un produs sau serviciu: design, implementare, formular de contact cu notificări în Telegram sau pe e-mail, adaptare pentru telefoane, SEO de bază și lansare pe domeniu.',
  },
  'corporate-site': {
    title: 'Site de prezentare pentru companie',
    includes: 'Site cu mai multe pagini pentru companie: servicii, studii de caz, blog sau noutăți, formulare de contact, mai multe limbi, panou de administrare pentru texte și noutăți, SEO de bază și lansare pe serverul dumneavoastră. Fără înregistrarea utilizatorilor și cabinete personale.',
  },
  'wordpress-tilda': {
    title: 'Site pe WordPress sau Tilda',
    includes: 'Site pe o platformă gata făcută, cu temă sau implementare proprie: pagini, formulare, adaptare pentru telefoane, SEO de bază. Textele, fotografiile și noutățile le editați singuri în panoul de administrare, fără programator.',
  },
  redesign: {
    title: 'Redesign de site',
    includes: 'Design și implementare noi, moderne, pentru site-ul dumneavoastră: analizăm ce îi încurcă pe clienți, refacem structura și ecranele, adaptăm pentru telefoane și mutăm conținutul fără a pierde pozițiile în căutare.',
  },
  'web-services': {
    title: 'Serviciu web sau cabinet personal',
    includes: 'Serviciu la cheie: frontend SPA și backend, roluri și autentificare, panou de administrare pentru date și utilizatori, parser sau bot după caz, lansare pe serverul dumneavoastră și predarea acceselor. Fără sistem de plată și SEO.',
  },
  'b2b-portal': {
    title: 'Portal B2B pentru angro și dealeri',
    includes: 'Cabinet pentru clientul angro: prețuri și reduceri individuale, catalog cu stocuri, comenzi și statusurile lor, facturi și acte de verificare. Schimb de date cu 1C (produse, prețuri, stocuri, comenzi), roluri pentru manageri și dealeri, panou de administrare.',
  },
  saas: {
    title: 'SaaS cu abonamente',
    includes: 'La cheie: tot ce are serviciul web, plus planuri tarifare, plata abonamentului, facturare și limite pe plan, pagini SEO pentru atragerea clienților. În panoul de administrare: utilizatori, planuri, plăți și statistici.',
  },
  marketplaces: {
    title: 'Marketplace sau magazin online la comandă',
    includes: 'La cheie: catalog cu filtre, sistem de plată, SEO (SSR, meta, sitemap), cabinete pentru cumpărători și vânzători, integrări. În panoul de administrare: produse, comenzi, clienți și statusuri.',
  },
  realtime: { title: 'Chat, notificări, apeluri video', includes: 'Modul în timp real pentru produsul dumneavoastră sau aplicație separată pe SignalR / WebRTC.' },
  desktop: { title: 'Aplicație desktop pentru Windows, macOS, Linux', includes: 'Aplicație multiplatformă cu instalator și actualizare automată.' },
  legacy: { title: 'Migrare și refactorizare legacy', includes: 'Audit al codului, plan de migrare, mutare pe etape fără oprirea lucrului.' },
  'tg-bot': { title: 'Bot Telegram', includes: 'Meniuri și scenarii, comenzi și plăți, notificări pentru manager, panou de administrare.' },
  'tg-mini-app': {
    title: 'Telegram Mini App',
    includes: 'Aplicație web în Telegram: catalog, coș, programări sau cabinet, autentificare fără înregistrare, plăți, bot inclus.',
  },
  'mobile-app': {
    title: 'Aplicație mobilă (iOS și Android)',
    includes: 'O singură aplicație React Native pentru iOS și Android: autentificare și profil, notificări push, conectare la API-ul sau backend-ul dumneavoastră, publicare în Google Play și App Store. Dezvoltare nativă în Kotlin: la cerere.',
  },
  parsing: { title: 'Parser de prețuri și date', includes: 'Colectare de pe site-uri și marketplace-uri, export în Excel / Google Sheets / 1C / Bitrix, după program.' },
  'ai-api': {
    title: 'Conectare AI prin API',
    includes: 'AI în serviciul sau botul existent: generare de texte, răspunsuri la întrebări, sortarea cererilor, rezumate; prompturi, limite, jurnalizare. Tokenii se plătesc separat.',
  },
  'ai-local': {
    title: 'Model local pe serverul dumneavoastră',
    includes: 'Lansare cu Ollama sau vLLM, API către model, conectare la serviciul dumneavoastră, verificarea vitezei și calității. Datele nu ies în exterior.',
  },
  'ai-rag': {
    title: 'Asistent AI pe datele dumneavoastră',
    includes: 'Răspunde din orice surse ale dumneavoastră: documente, site și bază de cunoștințe, corespondență, înregistrări de apeluri, scanări, cataloage, cu trimiteri la sursă. Chat în cabinet sau în Telegram.',
  },
  'ai-agents': {
    title: 'Sistem AI multi-agent',
    includes: 'Mai mulți agenți AI care colectează singuri date (email, CRM, GPS, bancă, documente), lucrează după program și evenimente, detectează abateri, pregătesc rapoarte și notificări. O bază de date comună, cabinet, jurnal de acțiuni.',
  },
  seo: { title: 'Audit SEO și accelerarea site-ului', includes: 'Audit tehnic, Core Web Vitals, indexare, listă de corecturi pe priorități.' },
  devops: { title: 'Lansare, Docker și CI/CD', includes: 'Server sau cloud, Docker, deploy automat, HTTPS, backup-uri și monitorizare.' },
  hourly: {
    title: 'Lucrări pe oră',
    includes: 'Sarcini care nu se încadrează în pachete: corecturi, funcții noi, refactorizare, consultații, code review. Estimarea în ore: înainte de start.',
  },
  support: { title: 'Suport tehnic și dezvoltare', includes: 'Până la 10 ore pe lună: corecturi, actualizări, mici îmbunătățiri, monitorizarea site-ului.' },
  webdesign: { title: 'Design de landing în Figma', includes: 'Machetă desktop + versiune mobilă, UI kit.' },
  uiux: { title: 'UI/UX pentru aplicație sau serviciu', includes: 'Prototip, ecrane cheie, sistem de design.' },
  logo: { title: 'Logo', includes: '3 concepte, rafinarea celui ales, fișiere sursă.' },
  brand: { title: 'Identitate vizuală', includes: 'Logo, culori, fonturi, aplicații, mini brandbook.' },
  cards: { title: 'Carduri pentru marketplace-uri', includes: 'Set de 10 slide-uri: imagine principală și infografice.' },
  social: { title: 'Creative pentru rețele sociale și reclamă', includes: 'Set de 10 machete într-un stil unitar.' },
  pres: { title: 'Prezentare', includes: 'Până la 10 slide-uri, PDF și fișier editabil.' },
  pack: { title: 'Ambalaj sau etichetă', includes: 'Design și pregătire pentru tipar după cerințele tipografiei.' },
  graphic: { title: 'Poligrafie', includes: 'Pliant, carte de vizită, banner: o machetă.' },
};

export const PRICE_BADGES_RO: Record<string, string[]> = {
  landing: ['La cheie', 'Adaptiv', 'SEO'],
  'wordpress-tilda': ['WordPress', 'Tilda', 'Cu panou de administrare'],
  'corporate-site': ['La cheie', 'Cu panou de administrare', 'SEO'],
  'mobile-app': ['iOS și Android', 'Publicare în magazine'],
  'web-services': ['La cheie', 'Cu panou de administrare', 'Lansare pe server'],
  'b2b-portal': ['Integrare cu 1C', 'Prețuri pe client'],
  saas: ['La cheie', 'Cu panou de administrare', 'Abonamente și plăți', 'SEO'],
  marketplaces: ['La cheie', 'Cu panou de administrare', 'Sistem de plată', 'SEO'],
};

export const PRICES_TEXT_RO = {
  title: 'Prețuri creare site-uri, boți și design în Moldova — POINTBREAK VexForge Lab',
  description:
    'Cât costă un site, un MVP, un serviciu web, SaaS, un magazin online, un bot Telegram, un parser, integrarea AI și designul. Chișinău, Tiraspol și la distanță.',
  heading: 'Prețuri',
  subheading:
    'Prețuri de pornire pentru serviciile principale. Suma finală și etapele le stabilim după un scurt brief.',
  from: 'de la',
  perMonth: '/ lună',
  perHour: '/ oră',
  onRequest: 'Preț la cerere, după caietul de sarcini',
  currency: 'Valuta',
  allPrices: 'Toate prețurile',
  estimateLink: 'Calculează proiectul',
  rateNote: 'convertit la cursul BNM, suma finală este cea din contract',
  faqHeading: 'Întrebări despre preț',
  faq: [
    {
      q: 'De ce prețul este indicat „de la”?',
      a: 'Acesta este costul volumului de bază din card. Suma exactă depinde de numărul de ecrane, roluri, integrări și complexitate: o numim după brief și o fixăm înainte de start.',
    },
    {
      q: 'Se poate mai ieftin?',
      a: 'Da, dacă reducem prima versiune: lansăm un MVP cu funcțiile principale, iar restul îl adăugăm mai târziu. Economia vine din volum, nu din calitate.',
    },
    {
      q: 'Se poate schimba prețul pe parcurs?',
      a: 'Nu, dacă nu se schimbă sarcina. Funcțiile noi, care nu erau în caietul de sarcini, le estimăm separat și le începem doar cu acordul dumneavoastră.',
    },
    {
      q: 'Cum plătesc dacă nu sunt în Moldova?',
      a: 'Ne înțelegem asupra modului convenabil: transfer bancar în euro sau dolari, card sau serviciu de plată.',
    },
    {
      q: 'De ce e mai ieftin decât la studiouri?',
      a: 'Fără birou, manageri și adaosul agenției: comunicați direct cu dezvoltatorul care scrie codul.',
    },
    {
      q: 'Ce include suportul după lansare?',
      a: '2 săptămâni de corectare gratuită a erorilor găsite. Apoi urmează pachet de suport de la $350 pe lună sau lucrări pe oră de la $25.',
    },
  ],
  more: 'Detalii',
  notesHeading: 'Cum se formează prețul',
  notes: [
    'Prețul „de la” acoperă volumul de bază descris în card. Paginile, limbile și integrările suplimentare se calculează separat.',
    'Lucrăm pe etape: avans 30–50%, restul după predare. Puteți plăti în lei, euro sau dolari, la curs.',
    'Domeniul, hostingul și serviciile plătite se achită separat și se înregistrează pe numele dumneavoastră.',
    'După lansare: 2 săptămâni de corecturi gratuite pentru erorile găsite.',
  ],
  ctaHeading: 'Aveți nevoie de o estimare exactă?',
  ctaText: 'Descrieți sarcina și în decurs de o zi vă răspundem cu estimarea costului.',
  ctaButton: 'Discutăm proiectul',
};
