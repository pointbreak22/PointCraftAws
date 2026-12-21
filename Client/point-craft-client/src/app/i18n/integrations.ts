import { ContentLocale } from '../interfaces/locale';

/**
 * A service the site's projects connect to, shown as a logo tile on service pages.
 * `icon` is a `brand-*` symbol in public/svg/icons.svg (paths from Simple Icons, CC0);
 * brands Simple Icons doesn't carry get a text monogram (`mono`) in the brand colour instead.
 * Colours are tuned to stay readable on both the dark and the light theme.
 */
export interface Integration {
  /** Romanian pages use the English name. */
  name: string | Record<ContentLocale, string>;
  color: string;
  icon?: string;
  mono?: string;
}

export const INTEGRATIONS: Record<string, Integration> = {
  '1c': { name: { ru: '1С', en: '1C' }, color: '#E8B400', mono: '1С' },
  amocrm: { name: 'amoCRM', color: '#3D8BFD', mono: 'amo' },
  bitrix24: { name: { ru: 'Битрикс24', en: 'Bitrix24' }, color: '#1FB5E8', mono: 'Б24' },
  yookassa: { name: { ru: 'ЮKassa', en: 'YooKassa' }, color: '#3D7BFF', mono: 'ЮK' },
  stripe: { name: 'Stripe', color: '#635BFF', icon: 'brand-stripe' },
  paypal: { name: 'PayPal', color: '#1A9BDB', icon: 'brand-paypal' },
  googlesheets: { name: 'Google Sheets', color: '#34A853', icon: 'brand-googlesheets' },
  telegram: { name: 'Telegram', color: '#26A5E4', icon: 'brand-telegram' },
  whatsapp: { name: 'WhatsApp', color: '#25D366', icon: 'brand-whatsapp' },
  openai: { name: 'OpenAI', color: '#10A37F', mono: 'AI' },
  anthropic: { name: 'Claude', color: '#D97757', icon: 'brand-anthropic' },
  wildberries: { name: 'Wildberries', color: '#CB11AB', mono: 'WB' },
  ozon: { name: 'Ozon', color: '#3D7BFF', mono: 'OZON' },
  woocommerce: { name: 'WooCommerce', color: '#A46BD0', mono: 'Woo' },
  yandexmetrica: { name: { ru: 'Яндекс Метрика', en: 'Yandex Metrica' }, color: '#FC3F1D', mono: 'Я' },
  yandexwebmaster: { name: { ru: 'Яндекс Вебмастер', en: 'Yandex Webmaster' }, color: '#FC3F1D', mono: 'Я' },
  googlesearchconsole: { name: 'Search Console', color: '#458CF5', icon: 'brand-googlesearchconsole' },
  googleanalytics: { name: 'Google Analytics', color: '#E37400', icon: 'brand-googleanalytics' },
  googletagmanager: { name: 'Tag Manager', color: '#4A8BEF', icon: 'brand-googletagmanager' },
  cloudflare: { name: 'Cloudflare', color: '#F38020', icon: 'brand-cloudflare' },
  redis: { name: 'Redis', color: '#FF4438', icon: 'brand-redis' },
  rabbitmq: { name: 'RabbitMQ', color: '#FF6600', icon: 'brand-rabbitmq' },
  firebase: { name: 'Firebase', color: '#F5B400', icon: 'brand-firebase' },
  azure: { name: 'Azure', color: '#1A8FDB', mono: 'Az' },
  aws: { name: 'AWS', color: '#F29100', mono: 'AWS' },
  laravel: { name: 'Laravel', color: '#FF2D20', icon: 'brand-laravel' },
  php: { name: 'PHP', color: '#8589C6', icon: 'brand-php' },
  wordpress: { name: 'WordPress', color: '#3CA0D8', icon: 'brand-wordpress' },
  postgresql: { name: 'PostgreSQL', color: '#5C84F0', icon: 'brand-postgresql' },
  dotnet: { name: '.NET', color: '#8B6CF0', icon: 'brand-dotnet' },
  angular: { name: 'Angular', color: '#F0386B', icon: 'brand-angular' },
  docker: { name: 'Docker', color: '#2496ED', icon: 'brand-docker' },
  githubactions: { name: 'GitHub Actions', color: '#2F8CFF', icon: 'brand-githubactions' },
  kubernetes: { name: 'Kubernetes', color: '#4F86EC', icon: 'brand-kubernetes' },
  nginx: { name: 'Nginx', color: '#1FA84F', icon: 'brand-nginx' },
  caddy: { name: 'Caddy', color: '#1F88C0', icon: 'brand-caddy' },
  grafana: { name: 'Grafana', color: '#F46800', icon: 'brand-grafana' },
  sentry: { name: 'Sentry', color: '#9C84E0', icon: 'brand-sentry' },
  n8n: { name: 'n8n', color: '#EA4B71', icon: 'brand-n8n' },
  apple: { name: 'macOS', color: '#8E8E93', icon: 'brand-apple' },
  linux: { name: 'Linux', color: '#E0A800', icon: 'brand-linux' },
  windows: { name: 'Windows', color: '#1A8FDB', mono: 'Win' },
};

/** Which logos each development service page shows, by the service's CMS slug. */
export const SERVICE_INTEGRATIONS: Record<string, string[]> = {
  'web-services': ['1c', 'amocrm', 'bitrix24', 'yookassa', 'stripe', 'googlesheets', 'telegram', 'openai'],
  'marketplaces-ecommerce': ['1c', 'wildberries', 'ozon', 'yookassa', 'stripe', 'paypal', 'woocommerce', 'yandexmetrica'],
  'realtime-apps': ['telegram', 'whatsapp', 'redis', 'rabbitmq', 'firebase', 'azure'],
  'desktop-apps': ['windows', 'apple', 'linux', 'dotnet', 'postgresql', 'googlesheets'],
  'automation-parsing': ['1c', 'amocrm', 'bitrix24', 'googlesheets', 'telegram', 'wildberries', 'ozon', 'n8n', 'openai', 'anthropic'],
  'legacy-migration': ['laravel', 'php', 'wordpress', 'postgresql', 'dotnet', 'angular'],
  'seo-performance': ['googlesearchconsole', 'yandexwebmaster', 'googleanalytics', 'yandexmetrica', 'googletagmanager', 'cloudflare'],
  'support-maintenance': ['githubactions', 'docker', 'sentry', 'grafana', 'cloudflare', 'wordpress', 'laravel', 'dotnet'],
  'telegram-bots': ['telegram', 'yookassa', 'stripe', 'amocrm', 'bitrix24', '1c', 'googlesheets', 'openai'],
  'b2b-portal': ['1c', 'bitrix24', 'amocrm', 'googlesheets', 'telegram', 'postgresql', 'dotnet', 'angular'],
  'devops-cloud': ['docker', 'githubactions', 'azure', 'aws', 'kubernetes', 'nginx', 'caddy', 'cloudflare', 'grafana', 'sentry'],
};
