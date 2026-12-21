import type { ProjectIdeaText } from '../project-ideas';

// Romanian card texts for the ready-to-start project ideas (i18n/project-ideas.ts), keyed by slug.
export const PROJECT_IDEAS_RO: Record<string, ProjectIdeaText> = {
  'telegram-mini-app': {
    title: 'Telegram Mini App și bot pentru afaceri',
    summary: 'Magazin, catalog, programări sau program de loialitate direct în Telegram: clientul comandă și plătește fără să instaleze o aplicație.',
    edge: 'Constructorii de Mini Apps aproape că nu știu plăți, CRM și logică nestandard — acestea se fac la comandă.',
  },
  'ai-assistant': {
    title: 'Asistent AI pe baza documentelor dumneavoastră',
    summary: 'Un chatbot care răspunde clienților și angajaților din prețurile, regulamentele și baza de cunoștințe proprie și transmite întrebările dificile unui manager.',
    edge: 'Boții gata făcuți nu vă cunosc documentele și nu știu să cheme un om la timp.',
  },
  'online-booking': {
    title: 'Programări online pentru salon, clinică sau service auto',
    summary: 'Clienții aleg singuri serviciul, specialistul și ora liberă, primesc mementouri, iar dumneavoastră vedeți programul tuturor angajaților într-o singură fereastră.',
    edge: 'Servicii de programare există, dar cer abonament și nu se adaptează la filiale, echipamente și avans.',
  },
  'custom-crm': {
    title: 'CRM pentru procesul dumneavoastră de vânzări',
    summary: 'Un CRM simplu, exact cu câmpurile, statusurile și rolurile de care aveți nevoie, în locul unui produs greoi pe care echipa nu a început să-l folosească.',
    edge: 'CRM-uri gata făcute sunt multe, dar impun procesul lor și cer plată pentru fiecare angajat.',
  },
  '1c-crm-integration': {
    title: 'Integrarea site-ului, 1C, CRM și marketplace-urilor',
    summary: 'Conectăm sistemele între care datele se mută acum manual: comenzile, stocurile, prețurile și clienții se sincronizează singuri.',
    edge: 'Nu există o soluție universală: fiecare companie are propria combinație de 1C, CRM, site și marketplace-uri.',
  },
  'marketplace-seller-analytics': {
    title: 'Analitică și automatizare pentru vânzătorii de pe marketplace-uri',
    summary: 'Un serviciu propriu pentru vânzătorii de pe marketplace-uri: unit economics pe fiecare produs, stocuri, reclamă și actualizarea automată a prețurilor.',
    edge: 'Servicii de analitică există, dar calculează în medie, nu costul și regulile dumneavoastră.',
  },
  'client-portal': {
    title: 'Cabinet personal pentru clienți',
    summary: 'Un cabinet unde clienții văd singuri statusul comenzilor, documentele, facturile și corespondența, iar managerii nu mai răspund la „ce se întâmplă cu comanda mea?”.',
    edge: 'Cabinete gata făcute pentru un anumit CRM sau 1C aproape nu există — se construiesc după proces.',
  },
  'price-monitoring': {
    title: 'Parser și monitorizarea prețurilor concurenților',
    summary: 'Un serviciu care colectează regulat prețurile, disponibilitatea și cardurile produselor de pe site-uri și marketplace-uri și trimite modificările într-un tabel sau în Telegram.',
    edge: 'Monitorizările gata făcute nu văd site-urile necesare și potrivesc prost produsele cu catalogul dumneavoastră.',
  },
  'inventory-management': {
    title: 'Evidența stocurilor și gestionarea comenzilor',
    summary: 'Evidența produselor, stocurilor și mișcărilor între depozite cu scaner de coduri de bare — pentru cei cărora 1C le e prea mult, iar Excel nu mai face față.',
    edge: 'Între Excel și un ERP greu aproape că nu există nimic — evidența mică pentru operațiunile proprii se face la comandă.',
  },
  'business-dashboard': {
    title: 'Dashboard pentru manager și rapoarte automate',
    summary: 'Toate cifrele cheie ale afacerii pe un singur ecran: vânzările, banii, reclama și munca echipei se adună automat, iar rezumatul vine în Telegram.',
    edge: 'Platformele BI sunt puternice, dar cer un analist; un dashboard simplu pentru metricile dumneavoastră e mai ușor de făcut.',
  },
};
