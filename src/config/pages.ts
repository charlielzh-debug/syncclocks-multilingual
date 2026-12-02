export interface PageConfig {
  slug: string;
  titleKey: string;
  descriptionKey: string;
  keywords: string[];
  intent: 'brand' | 'product' | 'industry' | 'guide' | 'comparison' | 'region';
  priority: number;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
}

// 页面配置矩阵 - 适用所有语言站点
export const PAGES: Record<string, PageConfig> = {
  // 首页 - 品牌导航
  home: {
    slug: '/',
    titleKey: 'home_title',
    descriptionKey: 'home_description',
    keywords: ['relojes sincronizados', 'fabricante reloj', 'sincronización tiempo'],
    intent: 'brand',
    priority: 1.0,
    changefreq: 'weekly'
  },

  // 产品页 - 商业意图
  products_analog: {
    slug: '/productos/relojes-analogicos/',
    titleKey: 'product_analog_title',
    descriptionKey: 'product_analog_description',
    keywords: ['reloj analógico sincronizado', 'reloj de pared sincronizado', 'reloj análogo'],
    intent: 'product',
    priority: 0.8,
    changefreq: 'monthly'
  },
  products_digital: {
    slug: '/productos/relojes-digitales/',
    titleKey: 'product_digital_title',
    descriptionKey: 'product_digital_description',
    keywords: ['reloj digital sincronizado', 'pantalla digital', 'LED sincronizado'],
    intent: 'product',
    priority: 0.8,
    changefreq: 'monthly'
  },
  products_ip: {
    slug: '/productos/relojes-ip/',
    titleKey: 'product_ip_title',
    descriptionKey: 'product_ip_description',
    keywords: ['reloj IP', 'reloj PoE', 'sincronización IP'],
    intent: 'product',
    priority: 0.8,
    changefreq: 'monthly'
  },
  products_ntp: {
    slug: '/productos/servidor-ntp/',
    titleKey: 'product_ntp_title',
    descriptionKey: 'product_ntp_description',
    keywords: ['servidor NTP', 'servidor tiempo', 'NTP industrial'],
    intent: 'product',
    priority: 0.8,
    changefreq: 'monthly'
  },
  products_wireless: {
    slug: '/productos/relojes-inalambricos/',
    titleKey: 'product_wireless_title',
    descriptionKey: 'product_wireless_description',
    keywords: ['reloj inalámbrico', 'sincronización inalámbrica', 'wireless clock'],
    intent: 'product',
    priority: 0.8,
    changefreq: 'monthly'
  },

  // 行业落地页 - 商业+信息混合
  industry_hospitals: {
    slug: '/sectores/hospitales/',
    titleKey: 'industry_hospitals_title',
    descriptionKey: 'industry_hospitals_description',
    keywords: ['relojes sincronizados hospitales', 'reloj hospital', 'sincronización médica'],
    intent: 'industry',
    priority: 0.9,
    changefreq: 'monthly'
  },
  industry_schools: {
    slug: '/sectores/escuelas/',
    titleKey: 'industry_schools_title',
    descriptionKey: 'industry_schools_description',
    keywords: ['relojes sincronizados escuela', 'sistema timbre escolar', 'reloj escolar'],
    intent: 'industry',
    priority: 0.9,
    changefreq: 'monthly'
  },
  industry_factories: {
    slug: '/sectores/fabricas/',
    titleKey: 'industry_factories_title',
    descriptionKey: 'industry_factories_description',
    keywords: ['control tiempo fábrica', 'sincronización industrial', 'reloj producción'],
    intent: 'industry',
    priority: 0.9,
    changefreq: 'monthly'
  },
  industry_airports: {
    slug: '/sectores/aeropuertos/',
    titleKey: 'industry_airports_title',
    descriptionKey: 'industry_airports_description',
    keywords: ['relojes aeropuerto', 'sincronización aeroportuaria', 'reloj transporte'],
    intent: 'industry',
    priority: 0.9,
    changefreq: 'monthly'
  },
  industry_datacenters: {
    slug: '/sectores/centros-de-datos/',
    titleKey: 'industry_datacenters_title',
    descriptionKey: 'industry_datacenters_description',
    keywords: ['sincronización data center', 'reloj servidor', 'PTP IEEE 1588'],
    intent: 'industry',
    priority: 0.9,
    changefreq: 'monthly'
  },
  industry_government: {
    slug: '/sectores/gobierno/',
    titleKey: 'industry_government_title',
    descriptionKey: 'industry_government_description',
    keywords: ['relojes gobierno', 'sincronización institucional', 'reloj oficial'],
    intent: 'industry',
    priority: 0.9,
    changefreq: 'monthly'
  },

  // 技术指南页 - 信息意图
  guide_ntp_intro: {
    slug: '/guias/que-es-ntp/',
    titleKey: 'guide_ntp_intro_title',
    descriptionKey: 'guide_ntp_intro_description',
    keywords: ['qué es NTP', 'protocolo NTP', 'servidor NTP'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },
  guide_ptp: {
    slug: '/guias/protocolo-ptp-ieee-1588/',
    titleKey: 'guide_ptp_title',
    descriptionKey: 'guide_ptp_description',
    keywords: ['protocolo PTP', 'IEEE 1588', 'sincronización precisión'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },
  guide_ip_vs_analog: {
    slug: '/guias/relojes-ip-vs-analogicos/',
    titleKey: 'guide_ip_vs_analog_title',
    descriptionKey: 'guide_ip_vs_analog_description',
    keywords: ['reloj IP vs analógico', 'diferencias', 'ventajas'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },
  guide_ntp_install: {
    slug: '/guias/instalacion-ntp-windows-linux/',
    titleKey: 'guide_ntp_install_title',
    descriptionKey: 'guide_ntp_install_description',
    keywords: ['instalar NTP', 'configurar servidor', 'Windows Linux'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },
  guide_precision: {
    slug: '/guias/precision-tiempo-industria/',
    titleKey: 'guide_precision_title',
    descriptionKey: 'guide_precision_description',
    keywords: ['precisión tiempo', 'industria 4.0', 'sincronización exacta'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },
  guide_maintenance: {
    slug: '/guias/mantenimiento-relojes-sincronizados/',
    titleKey: 'guide_maintenance_title',
    descriptionKey: 'guide_maintenance_description',
    keywords: ['mantenimiento reloj', 'conservación', 'cuidado'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },
  guide_how_it_works: {
    slug: '/guias/como-funciona-sincronizacion/',
    titleKey: 'guide_how_it_works_title',
    descriptionKey: 'guide_how_it_works_description',
    keywords: ['cómo funciona', 'sincronización', 'explicación técnica'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },
  guide_oem: {
    slug: '/guias/relojes-oem-privatelabel/',
    titleKey: 'guide_oem_title',
    descriptionKey: 'guide_oem_description',
    keywords: ['relojes OEM', 'marca propia', 'privatelabel'],
    intent: 'guide',
    priority: 0.7,
    changefreq: 'yearly'
  },

  // 对比选型页 - 比较意图
  comparison_ntp_vs_ptp: {
    slug: '/comparativas/ntp-vs-ptp/',
    titleKey: 'comparison_ntp_vs_ptp_title',
    descriptionKey: 'comparison_ntp_vs_ptp_description',
    keywords: ['NTP vs PTP', 'diferencias', 'cuál usar'],
    intent: 'comparison',
    priority: 0.75,
    changefreq: 'yearly'
  },
  comparison_ip_vs_gps: {
    slug: '/comparativas/relojes-ip-vs-gps/',
    titleKey: 'comparison_ip_vs_gps_title',
    descriptionKey: 'comparison_ip_vs_gps_description',
    keywords: ['reloj IP vs GPS', 'sincronización GPS', 'alternativas'],
    intent: 'comparison',
    priority: 0.75,
    changefreq: 'yearly'
  },
  comparison_analog_vs_digital: {
    slug: '/comparativas/analogico-vs-digital/',
    titleKey: 'comparison_analog_vs_digital_title',
    descriptionKey: 'comparison_analog_vs_digital_description',
    keywords: ['analógico vs digital', 'ventajas desventajas', 'cuál elegir'],
    intent: 'comparison',
    priority: 0.75,
    changefreq: 'yearly'
  },
  comparison_poe_vs_wireless: {
    slug: '/comparativas/relojes-poe-vs-inalambrico/',
    titleKey: 'comparison_poe_vs_wireless_title',
    descriptionKey: 'comparison_poe_vs_wireless_description',
    keywords: ['PoE vs inalámbrico', 'instalación', 'confiabilidad'],
    intent: 'comparison',
    priority: 0.75,
    changefreq: 'yearly'
  },

  // 支持页
  oem: {
    slug: '/oem/',
    titleKey: 'oem_title',
    descriptionKey: 'oem_description',
    keywords: ['relojes OEM', 'fabricante', 'privatelabel'],
    intent: 'product',
    priority: 0.8,
    changefreq: 'monthly'
  },

  // 政策页
  contact: {
    slug: '/contacto/',
    titleKey: 'contact_title',
    descriptionKey: 'contact_description',
    keywords: ['contacto', 'formulario', 'comunicarse'],
    intent: 'brand',
    priority: 0.8,
    changefreq: 'monthly'
  },
  privacy: {
    slug: '/privacidad/',
    titleKey: 'privacy_title',
    descriptionKey: 'privacy_description',
    keywords: [],
    intent: 'brand',
    priority: 0.5,
    changefreq: 'yearly'
  },
  terms: {
    slug: '/terminos/',
    titleKey: 'terms_title',
    descriptionKey: 'terms_description',
    keywords: [],
    intent: 'brand',
    priority: 0.5,
    changefreq: 'yearly'
  }
};

export function getAllPages(): PageConfig[] {
  return Object.values(PAGES);
}
