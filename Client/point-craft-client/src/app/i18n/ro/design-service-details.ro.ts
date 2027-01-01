import type { DesignServiceDetails } from '../design-service-details';

// Romanian page texts for the design services (i18n/design-service-details.ts), keyed by slug.
export const DESIGN_SERVICE_DETAILS_RO: Record<string, DesignServiceDetails> = {
  'web-design': {
    body: [
      'Site-ul întâmpină clientul înaintea dumneavoastră. De aceea web designul nu începe cu imagini frumoase, ci cu structura: cine vine pe pagină, ce caută și ce acțiune trebuie să facă (să lase o cerere, să cumpere, să se programeze).',
      'Mai întâi construim prototipul: blocuri, ordine, texte provizorii, apeluri la acțiune. Când logica este agreată, desenăm designul în Figma, pentru desktop, tabletă și telefon, cu stările butoanelor, formularelor și meniurilor.',
      'La final primiți machete după care orice dezvoltator implementează site-ul fără presupuneri: UI kit, grilă, culori, fonturi, iconițe și grafică exportată. La nevoie, site-ul poate fi predat imediat în dezvoltare.',
    ],
    deliverables: ['Prototipul paginilor', 'Machete adaptive în Figma', 'UI kit: culori, fonturi, componente', 'Export de grafică și iconițe', 'Recomandări pentru texte și structura SEO'],
    seoTitle: 'Web design pentru site și landing la comandă, în Figma',
    seoDescription: 'Design de site-uri, landing-uri și magazine online: prototip, machete adaptive în Figma, UI kit pentru dezvoltator. Structură pentru cereri și SEO.',
    keywords: ['web design', 'design site', 'design landing page', 'comandă design site', 'design magazin online', 'machetă site Figma', 'redesign site'],
  },
  'ui-ux-design': {
    body: [
      'O interfață bună nu se observă: omul pur și simplu face ce a venit să facă. Designul UI/UX înseamnă mai întâi scenarii și logica ecranelor, abia apoi culori și butoane.',
      'Analizăm sarcinile utilizatorilor și ale afacerii, desenăm harta ecranelor și traseele utilizatorilor, construim un prototip interactiv în Figma, pe care produsul poate fi verificat înainte de dezvoltare. Apoi urmează designul vizual și sistemul de design: componente, stări, spațieri și tokeni.',
      'Potrivit pentru aplicații mobile, SaaS, CRM, cabinete personale și panouri de administrare. Dacă produsul există deja, începem cu un audit UX: găsim locurile unde utilizatorii se încurcă și pleacă și propunem un redesign.',
    ],
    deliverables: ['Scenarii de utilizare și harta ecranelor', 'Prototip interactiv', 'Designul tuturor ecranelor și stărilor', 'Sistem de design în Figma', 'Specificații pentru dezvoltatori'],
    seoTitle: 'Design UI/UX pentru aplicații mobile, SaaS și servicii web',
    seoDescription: 'Proiectarea interfețelor: scenarii, prototip în Figma, designul ecranelor și sistem de design pentru aplicații mobile, SaaS, CRM și cabinete personale.',
    keywords: ['design UI/UX', 'design aplicație mobilă', 'design interfață', 'audit UX', 'design SaaS', 'prototip aplicație', 'sistem de design'],
  },
  'logo-branding': {
    body: [
      'Logo-ul este fața brandului, iar identitatea vizuală este ceea ce vă face recunoscut chiar și fără logo: culori, fonturi, grafică, ton.',
      'Lucrul începe cu brieful: cu ce vă ocupați, cine sunt clienții, cine sunt concurenții și cum trebuie să se simtă brandul. Apoi urmează câteva concepte de logo, rafinarea celui ales și construirea identității vizuale în jurul lui.',
      'Logo-ul îl facem vectorial, în versiuni pentru fundal deschis și întunecat, pentru avatar și favicon. Regulile de utilizare le adunăm într-un brandbook sau un ghid scurt, ca stilul să nu se destrame în mâinile diferiților furnizori.',
    ],
    deliverables: ['Logo vectorial (SVG, PDF, PNG)', 'Paletă de culori și fonturi', 'Elemente grafice și modele', 'Brandbook sau ghid', 'Machete de suporturi: cărți de vizită, formulare, rețele sociale'],
    seoTitle: 'Creare logo și identitate vizuală, brandbook',
    seoDescription: 'Crearea logo-ului, identității vizuale și brandbook-ului: mai multe concepte, fișiere vectoriale, culori, fonturi și suporturi pentru un brand nou sau rebranding.',
    keywords: ['creare logo', 'comandă logo', 'identitate vizuală', 'brandbook', 'branding Moldova', 'rebranding', 'design logo Chișinău'],
  },
  'marketplace-design': {
    body: [
      'Pe un marketplace, cumpărătorul vede mai întâi imaginea și abia apoi prețul și recenziile. Slide-ul principal decide dacă se dă click pe produs în listă, iar celelalte, dacă produsul este cumpărat.',
      'Studiem produsul, concurenții din categorie și întrebările cumpărătorilor, apoi construim o serie de slide-uri: principal, avantaje, dimensiuni și compoziție, scenarii de utilizare, conținutul pachetului. Respectăm cerințele platformei privind dimensiunile, textul și fundalul, ca să treacă moderarea.',
      'Facem carduri pentru Wildberries, Ozon, Amazon și alte platforme, precum și conținut Rich și pagini A+. Puteți comanda un card de probă sau designul întregii linii într-un stil unitar.',
    ],
    deliverables: ['Slide principal și serie de infografice', 'Conținut Rich / A+', 'Stil unitar pentru linia de produse', 'Fișiere în dimensiunile platformei', 'Surse pentru modificări viitoare'],
    seoTitle: 'Design carduri de produs și infografice pentru marketplace-uri',
    seoDescription: 'Design de carduri și infografice pentru marketplace-uri: Wildberries, Ozon, Amazon. Slide principal pentru click, avantajele produsului, conținut Rich.',
    keywords: ['design carduri marketplace', 'infografice pentru Wildberries', 'carduri pentru Ozon', 'design card produs', 'conținut Rich', 'infografice marketplace'],
  },
  'graphic-design': {
    body: [
      'Designul grafic înseamnă tot ce afacerea arată oamenilor pe hârtie și pe ecran, în afară de site: bannere, pliante, broșuri, cataloage, meniuri, firme, afișe.',
      'Fiecare machetă o facem pentru o sarcină și un loc concret: ce se vede de la distanță, ce se citește de aproape, cât text încape. Pentru tipar pregătim fișierele după cerințele tipografiei: margini de tăiere, profil de culoare, rezoluție.',
      'Dacă aveți deja o identitate vizuală, lucrăm în ea; dacă nu: putem aduna reguli de bază, ca toate materialele să arate ca o familie.',
    ],
    deliverables: ['Machete în formatele necesare', 'Fișiere pentru tipar (PDF, CMYK, margini de tăiere)', 'Versiuni pentru ecran și rețele sociale', 'Surse pentru modificări'],
    seoTitle: 'Design grafic: bannere, pliante, broșuri, poligrafie',
    seoDescription: 'Design grafic la comandă: bannere, pliante, broșuri, cataloage, meniuri și publicitate exterioară. Machete pentru tipar și publicare în stilul dumneavoastră.',
    keywords: ['design grafic', 'design banner', 'design pliant', 'design broșură', 'design poligrafie', 'design meniu', 'publicitate exterioară'],
  },
  'social-media-design': {
    body: [
      'Feed-ul din rețelele sociale este o vitrină. Un stil vizual unitar face contul recognoscibil și economisește timp: postările noi se construiesc din șabloane gata făcute în câteva minute.',
      'Creăm designul profilului (avatar, coperte, highlights), șabloane de postări, carusele și stories, precum și creative publicitare pentru targetare în toate dimensiunile necesare. Pentru YouTube: miniaturi pe care vrei să le deschizi și designul canalului.',
      'Șabloanele le predăm în Figma sau Canva, ca dumneavoastră sau specialistul SMM să puteți schimba textele și fotografiile fără designer.',
    ],
    deliverables: ['Designul profilului', 'Șabloane de postări, carusele și stories', 'Creative publicitare în diverse formate', 'Miniaturi și design YouTube', 'Șabloane editabile în Figma sau Canva'],
    seoTitle: 'Design pentru rețele sociale: Instagram, Telegram, creative',
    seoDescription: 'Design pentru rețele sociale și creative publicitare: șabloane de postări și stories, coperte, avatare, miniaturi YouTube, creative pentru reclamă targetată.',
    keywords: ['design rețele sociale', 'design Instagram', 'design canal Telegram', 'creative publicitare', 'șabloane stories', 'miniaturi YouTube', 'design postări'],
  },
  'presentation-design': {
    body: [
      'O prezentare trebuie să ducă ascultătorul spre o decizie: să investească, să cumpere, să aprobe. De aceea mai întâi construim logica și povestea, apoi designul slide-urilor.',
      'Ajutăm cu structura și textele, transformăm tabelele și cifrele în grafice și scheme clare, alegem vizualul. Pentru pitch deck-uri ținem cont de ce caută investitorii; pentru oferte comerciale, de ce trebuie să vadă clientul ca să spună „da”.',
      'Lucrăm în PowerPoint, Keynote, Google Slides sau Figma. Puteți comanda o prezentare unică sau un șablon de brand după care echipa își va construi singură slide-urile.',
    ],
    deliverables: ['Structura și logica prezentării', 'Designul tuturor slide-urilor', 'Grafice, scheme, infografice', 'Fișier editabil', 'Șablon de brand pentru echipă'],
    seoTitle: 'Design de prezentări la comandă: pitch deck-uri, oferte, discursuri',
    seoDescription: 'Design de prezentări pentru investitori, vânzări și discursuri: structură, infografice, șablon de brand în PowerPoint, Keynote sau Google Slides.',
    keywords: ['design prezentări', 'comandă prezentare', 'pitch deck', 'prezentare pentru investitori', 'design ofertă comercială', 'șablon prezentare'],
  },
  'packaging-design': {
    body: [
      'Ambalajul vinde pe raft și în fotografia din cardul produsului. Trebuie să iasă în evidență printre concurenți, să explice ce e înăuntru și să respecte cerințele de marcare.',
      'Începem cu analiza categoriei și a concurenților, apoi propunem concepte, rafinăm conceptul ales și pregătim desfășuratele pentru construcția concretă: cutie, borcan, pungă, etichetă sau sticker.',
      'Facem vizualizări 3D ale ambalajului pentru site și marketplace-uri, iar fișierele de tipar le pregătim după cerințele tehnice ale tipografiei dumneavoastră.',
    ],
    deliverables: ['Concepte de ambalaj', 'Desfășurate și etichete', 'Vizualizări 3D', 'Fișiere pentru tipografie', 'Variante pentru linii de arome, dimensiuni, serii'],
    seoTitle: 'Design de ambalaje și etichete la comandă',
    seoDescription: 'Design de ambalaje, etichete și stickere: concept pentru brand, desfășurate, vizualizare 3D pentru marketplace-uri și fișiere de tipar pentru tipografie.',
    keywords: ['design ambalaje', 'design etichetă', 'creare ambalaj', 'design cutie', 'design stickere', 'ambalaj pentru marketplace'],
  },
};
