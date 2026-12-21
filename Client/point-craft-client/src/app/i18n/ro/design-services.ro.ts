import type { DesignServiceText } from '../design-services';

// Romanian card texts for the design services (i18n/design-services.ts), keyed by slug.
export const DESIGN_SERVICES_RO: Record<string, DesignServiceText> = {
  'graphic-design': {
    title: 'Design grafic și poligrafie',
    description: 'Bannere, pliante, broșuri, cataloage, meniuri și publicitate exterioară — machete gata de tipar și publicare.',
    features: ['Bannere pentru site și reclamă', 'Pliante, broșuri, cataloage, meniuri', 'Publicitate exterioară și firme', 'Pregătirea fișierelor pentru tipar'],
    audience: 'Magazine, cafenele, evenimente, afaceri',
  },
  'web-design': {
    title: 'Web design pentru site-uri și landing-uri',
    description: 'Designul site-urilor, landing-urilor și magazinelor online în Figma: de la structură și prototip la machete adaptive, gata de implementare.',
    features: ['Structura și prototipul paginilor', 'Adaptiv: desktop, tabletă, mobil', 'UI kit și stiluri pentru dezvoltator', 'Machete pentru SEO și conversie'],
    audience: 'Afaceri, startup-uri, experți',
  },
  'ui-ux-design': {
    title: 'Design UI/UX pentru aplicații și servicii',
    description: 'Proiectarea interfețelor pentru aplicații mobile și web, SaaS și cabinete personale: scenarii, prototipuri, sistem de design.',
    features: ['Scenarii de utilizare și CJM', 'Prototip interactiv în Figma', 'Sistem de design și componente', 'Audit și redesign al UI existent'],
    audience: 'Produse, SaaS, aplicații mobile',
  },
  'logo-branding': {
    title: 'Logo și identitate vizuală',
    description: 'Crearea logo-ului, a identității vizuale și a brandbook-ului: semn, fonturi, culori și suporturi după care brandul este recunoscut.',
    features: ['Logo în mai multe concepte', 'Culori, fonturi, elemente grafice', 'Brandbook sau ghid de utilizare', 'Cărți de vizită, formulare, avatare pentru rețele'],
    audience: 'Branduri noi și rebranding',
  },
  'marketplace-design': {
    title: 'Carduri și infografice pentru marketplace-uri',
    description: 'Design de carduri de produs și infografice pentru Wildberries, Ozon, Amazon și alte platforme: slide-uri care vând și trec moderarea.',
    features: ['Slide principal pentru click în listă', 'Infografice cu avantajele produsului', 'Conținut Rich și pagini A+', 'Respectarea cerințelor platformei'],
    audience: 'Vânzători și branduri pe marketplace-uri',
  },
  'social-media-design': {
    title: 'Design pentru rețele sociale și reclamă',
    description: 'Design pentru Instagram, Telegram, Facebook și YouTube, șabloane de postări și stories, creative publicitare pentru targetare.',
    features: ['Șabloane de postări și stories', 'Coperte, avatare, highlights', 'Creative publicitare în diverse formate', 'Miniaturi și coperte pentru YouTube'],
    audience: 'Bloggeri, SMM, afaceri în rețele sociale',
  },
  'presentation-design': {
    title: 'Design de prezentări',
    description: 'Prezentări pentru investitori, vânzări și discursuri: structură, vizualizarea datelor și șablon în PowerPoint, Keynote sau Google Slides.',
    features: ['Pitch deck-uri pentru investitori', 'Oferte comerciale', 'Infografice, scheme, grafice', 'Șablon editabil pentru brand'],
    audience: 'Startup-uri, departamente de vânzări, speakeri',
  },
  'packaging-design': {
    title: 'Design de ambalaje și etichete',
    description: 'Ambalaje, etichete și stickere care evidențiază produsul pe raft și în fotografii: de la concept la fișiere pentru tipografie.',
    features: ['Concept de ambalaj pentru brand', 'Etichete, stickere, cutii', 'Vizualizare 3D pentru carduri', 'Pregătire pentru tipar după cerințele tipografiei'],
    audience: 'Producători și branduri locale',
  },
};
