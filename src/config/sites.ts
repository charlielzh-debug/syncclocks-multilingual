export interface SiteConfig {
  id: string;
  domain: string;
  language: string;
  country: string;
  countryCode: string;
  locale: string;
  region: string;
  timezone: string;
  currency: string;
  currencySymbol: string;
  contactEmail: string;
  whatsapp?: string;
  companyName: string;
}

export const SITES: Record<string, SiteConfig> = {
  mx: {
    id: 'mx',
    domain: 'mx.syncclocks.com',
    language: 'es',
    country: '墨西哥',
    countryCode: 'MX',
    locale: 'es-MX',
    region: 'America/Mexico_City',
    timezone: 'CST',
    currency: 'MXN',
    currencySymbol: '$',
    contactEmail: 'info@syncclocks.com',
    whatsapp: '+52',
    companyName: 'HC Electronics - México'
  },
  sa: {
    id: 'sa',
    domain: 'sa.syncclocks.com',
    language: 'ar',
    country: '沙特阿拉伯',
    countryCode: 'SA',
    locale: 'ar-SA',
    region: 'Asia/Riyadh',
    timezone: 'AST',
    currency: 'SAR',
    currencySymbol: '﷼',
    contactEmail: 'info@syncclocks.com',
    companyName: 'HC Electronics - السعودية'
  },
  br: {
    id: 'br',
    domain: 'br.syncclocks.com',
    language: 'pt',
    country: '巴西',
    countryCode: 'BR',
    locale: 'pt-BR',
    region: 'America/Sao_Paulo',
    timezone: 'BRT',
    currency: 'BRL',
    currencySymbol: 'R$',
    contactEmail: 'info@syncclocks.com',
    whatsapp: '+55',
    companyName: 'HC Electronics - Brasil'
  },
  es: {
    id: 'es',
    domain: 'es.syncclocks.com',
    language: 'es',
    country: '全球西班牙语',
    countryCode: 'ES',
    locale: 'es-ES',
    region: 'Europe/Madrid',
    timezone: 'CET',
    currency: 'USD',
    currencySymbol: '$',
    contactEmail: 'info@syncclocks.com',
    companyName: 'HC Electronics - España'
  }
};

export const DEFAULT_SITE = 'es';

export function getSiteConfig(siteId?: string): SiteConfig {
  const id = siteId || DEFAULT_SITE;
  return SITES[id] || SITES[DEFAULT_SITE];
}
