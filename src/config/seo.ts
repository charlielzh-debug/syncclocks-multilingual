export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  image?: string;
  author?: string;
}

export interface HrefLangConfig {
  hreflangs: Array<{
    lang: string;
    url: string;
  }>;
  canonical: string;
}

export interface SchemaConfig {
  '@context': string;
  '@type': string;
  [key: string]: any;
}

export function generateHreflangs(
  slug: string,
  sites: Array<{ id: string; locale: string; domain: string }>
): HrefLangConfig {
  const hreflangs = sites.map(site => ({
    lang: site.locale,
    url: `https://${site.domain}${slug}`
  }));

  // Add x-default
  hreflangs.push({
    lang: 'x-default',
    url: `https://syncclocks.com${slug}`
  });

  return {
    hreflangs,
    canonical: hreflangs[0].url
  };
}

export function generateOrganizationSchema(config: any): SchemaConfig {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.companyName,
    url: `https://${config.domain}`,
    logo: `https://${config.domain}/logo.png`,
    description: config.description,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Sales',
      email: config.contactEmail
    },
    sameAs: [
      'https://www.linkedin.com/company/hc-electronics'
    ]
  };
}

export function generateProductSchema(product: any): SchemaConfig {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    brand: {
      '@type': 'Brand',
      name: 'HC Electronics'
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      priceRange: product.priceRange || 'Contact for pricing',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: product.rating && {
      '@type': 'AggregateRating',
      ratingValue: product.rating.value,
      reviewCount: product.rating.count
    }
  };
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>): SchemaConfig {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function generateArticleSchema(article: any): SchemaConfig {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      '@type': 'Organization',
      name: 'HC Electronics'
    },
    publisher: {
      '@type': 'Organization',
      name: 'HC Electronics',
      logo: {
        '@type': 'ImageObject',
        url: 'https://syncclocks.com/logo.png'
      }
    }
  };
}
