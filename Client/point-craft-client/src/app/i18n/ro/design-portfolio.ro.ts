import type { PortfolioWorkText } from '../design-portfolio';

// Romanian texts for the design portfolio (i18n/design-portfolio.ts), keyed by slug. `captions`
// follow the order of the work's shots.
export const DESIGN_PORTFOLIO_RO: Record<string, { text: PortfolioWorkText; coverAlt: string; captions: string[] }> = {
  'grido-coffee-to-go': {
    text: {
      title: 'GRIDO Coffee to Go — identitatea unei cafenele',
      category: 'Identitate vizuală și ambalaje',
      description:
        'Concept de identitate vizuală pentru o cafenea la pachet: brief și moodboard, logo și construcția lui, culori și tipografie, model de brand, ambalaje pentru pahare, gustări și pungi, afiș publicitar.',
      tags: ['Logo', 'Brandbook', 'Ambalaje', 'Model', 'Afiș'],
    },
    coverAlt: 'GRIDO Coffee to Go: slide-ul de titlu al identității',
    captions: [
      'Slide de titlu',
      'Concept: cafea, onigiri, plăcintă, baton, pungă',
      'Ambalaje pentru produse alimentare',
      'Pahare pentru băuturi',
      'Punga de brand',
      'Logo',
      'Variante de culoare ale logo-ului',
      'Modelul de brand',
      'Afiș publicitar',
      'Moodboard',
    ],
  },
  'trailpeak-banner': {
    text: {
      title: 'Banner publicitar pentru geaca TRAILPEAK',
      category: 'Bannere',
      description:
        'Banner publicitar de îmbrăcăminte pentru rețele sociale și marketplace-uri: titlu puternic, avantaje cu iconițe, etichetă de reducere și logo-ul brandului pe o fotografie atmosferică.',
      tags: ['Banner', 'Reclamă', 'Rețele sociale', 'Photoshop'],
    },
    coverAlt: 'Banner pentru geaca impermeabilă TRAILPEAK',
    captions: ['Banner 1080×1350 pentru rețele sociale'],
  },
  'vector-emblems': {
    text: {
      title: 'Embleme vectoriale',
      category: 'Iconițe și embleme',
      description:
        'Embleme rotunde în stil flat — far și rachetă. Vector curat, potrivit pentru iconițe, stickere, insigne, merch și design pentru rețele sociale.',
      tags: ['Vector', 'Flat', 'Iconițe', 'Illustrator'],
    },
    coverAlt: 'Embleme vectoriale: far și rachetă',
    captions: ['Emblema „Far”', 'Emblema „Rachetă”'],
  },
  'art-supplies-pattern': {
    text: {
      title: 'Model cu ustensile pentru creație',
      category: 'Modele',
      description:
        'Model fără cusătură creat în Adobe Illustrator: pensule, vopsele, palete și caiete. Potrivit pentru ambalaje, textile, tapete și suporturi de brand.',
      tags: ['Model', 'Fără cusătură', 'Textile', 'Illustrator'],
    },
    coverAlt: 'Model cu pensule, vopsele și palete',
    captions: ['Model fără cusătură'],
  },
  'decorative-lettering': {
    text: {
      title: 'Lettering decorativ',
      category: 'Lettering',
      description: 'Inscripțiile caligrafice Sabotage și Original — bază pentru logo, imprimeu pe haine, copertă sau ambalaj.',
      tags: ['Lettering', 'Caligrafie', 'Tipografie'],
    },
    coverAlt: 'Lettering Sabotage și Original',
    captions: ['Inscripția Sabotage', 'Inscripția Original'],
  },
  'minimal-art': {
    text: {
      title: 'Artă minimalistă',
      category: 'Ilustrații',
      description:
        'Ilustrații vectoriale în stil minimalist: forme plate și vii, compoziție curată. Pentru postere, coperte, rețele sociale și merch.',
      tags: ['Ilustrație', 'Minimalism', 'Vector'],
    },
    coverAlt: 'Artă minimalistă: ramură de brad înzăpezită',
    captions: ['Seria „Buze”', 'Ramură înzăpezită', 'Copac'],
  },
};
