// Public identity of the site — used for canonical URLs, Open Graph and JSON-LD. If the domain
// changes again, also update Site__BaseUrl in docker-compose.yml (sitemap), robots.txt, the
// Caddyfile and allowedHosts in angular.json.
export const SITE_URL = 'https://pointbreakvexforge.com';
export const SITE_NAME = 'POINTBREAK VexForge Lab';
/**
 * Other spellings people type for the brand — fed to JSON-LD alternateName and the home page keywords so
 * search engines tie "pointbreak vexforge", "vex forge", the old name etc. to this site.
 */
export const SITE_ALTERNATE_NAMES = [
  'PointBreak VexForge',
  'PointBreak VexForge Lab',
  'VexForge Lab',
  'VexForge',
  'PointBreak Vex Forge',
  'POINTBREAK22 Lab',
] as const;
/** Lower-case search phrases for the brand itself, for <meta name="keywords"> on the home page. */
export const BRAND_KEYWORDS = [
  'pointbreak vexforge',
  'pointbreak vexforge lab',
  'vexforge',
  'vexforge lab',
  'vex forge',
  'pointbreak vex forge',
  'pointbreak lab',
];
export const SITE_LOGO = `${SITE_URL}/logo.png`;
/** 1200×630 link-preview images (public/og-ru.png, og-en.png), one per locale. */
export const OG_IMAGE = { ru: `${SITE_URL}/og-ru.png`, en: `${SITE_URL}/og-en.png` } as const;
/** Link-preview images of the design section (/design…), same size. */
export const OG_IMAGE_DESIGN = { ru: `${SITE_URL}/og-design-ru.png`, en: `${SITE_URL}/og-design-en.png` } as const;
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;
export const GITHUB_URL = 'https://github.com/pointbreak22';
/** Direct contact: one number for calls and WhatsApp, Telegram by username, team email (quick-contact button, footer, contact section, JSON-LD). */
export const CONTACT_PHONE = '+37377722568';
export const CONTACT_PHONE_DISPLAY = '+373 777 22 568';
export const CONTACT_EMAIL = 'hello@pointbreakvexforge.com';
export const CONTACT_LINKS = {
  whatsapp: 'https://wa.me/37377722568',
  telegram: 'https://t.me/new_pointbreak22',
  phone: 'tel:+37377722568',
  email: 'mailto:hello@pointbreakvexforge.com',
} as const;
/**
 * Where we work, for JSON-LD areaServed: Moldova and its main cities first, so local searches
 * ("разработка сайтов Кишинёв", "creare site Chișinău", "создание сайтов Тирасполь") match, then
 * the rest of the world, because orders come in remotely from anywhere.
 */
export const AREA_SERVED = [
  { '@type': 'Country', name: 'Moldova', alternateName: ['Молдова', 'Republica Moldova'] },
  { '@type': 'City', name: 'Chișinău', alternateName: ['Кишинёв', 'Кишинев', 'Chisinau'] },
  { '@type': 'City', name: 'Tiraspol', alternateName: ['Тирасполь'] },
  { '@type': 'City', name: 'Bălți', alternateName: ['Бельцы', 'Balti'] },
  { '@type': 'City', name: 'Bender', alternateName: ['Бендеры', 'Tighina'] },
  'Worldwide',
];
/** Country of the business for JSON-LD address (no street address is published). */
export const SITE_ADDRESS = { '@type': 'PostalAddress', addressCountry: 'MD' } as const;
/** Local search phrases (city/country + service) for <meta name="keywords">, per locale. */
export const GEO_KEYWORDS = {
  ru: [
    'разработка сайтов Кишинёв', 'создание сайтов Кишинёв', 'заказать сайт Кишинёв', 'разработка сайтов Молдова',
    'заказать сайт Молдова', 'создание сайтов Молдова', 'разработка сайтов Тирасполь', 'создание сайтов Тирасполь',
    'заказать сайт Тирасполь', 'разработка сайтов ПМР', 'веб-студия Кишинёв', 'разработка приложений Молдова',
  ],
  en: [
    'web development Moldova', 'website development Chisinau', 'web developer Chisinau', 'web design Moldova',
    'web development Tiraspol', 'software development company Moldova', 'app development Moldova', 'remote web development team',
  ],
  ro: [
    'creare site Chișinău', 'creare site chisinau', 'creare site-uri Moldova', 'dezvoltare web Chișinău', 'comandă site Moldova',
    'creare site Tiraspol', 'web studio Chișinău', 'dezvoltare aplicații Moldova', 'creare magazin online Moldova',
  ],
} as const;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
