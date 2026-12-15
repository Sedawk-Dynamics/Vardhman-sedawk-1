import type { Metadata } from 'next'

/**
 * Master SEO configuration for the whole site.
 * Update SITE_URL to your live domain so canonical URLs, sitemap and
 * Open Graph resolve correctly. This is the single place to change it.
 */
export const SITE_URL = 'https://www.bvwindia.com'

export const SITE_NAME = 'BVW — Vardhman Composites India'
export const SITE_SHORT_NAME = 'BVW India'

export const SITE_DESCRIPTION =
  'Vardhman Composites India manufactures premium WPC building solutions, energy-efficient UPVC windows and UPVC pipes & fittings under the BVW brand. Trusted by architects, builders and contractors across India.'

export const SITE_KEYWORDS = [
  'WPC door', 'WPC frames', 'WPC cladding', 'WPC decking', 'WPC boards', 'WPC jali',
  'WPC profiles', 'WPC hollow profiles', 'WPC louvers', 'WPC mouldings',
  'UPVC windows', 'UPVC pipes & fittings', 'composite profiles',
  'BVW', 'Vardhman Composites India', 'WPC manufacturer India', 'termite proof doors', 'waterproof WPC',
]

export const OG_IMAGE = '/images/hero-bg.jpg'
export const LOGO_URL =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bvw%20logo%20png-1jce7kt517XIU42ieBYqpsYj9BWk56.png'

export const ORG = {
  legalName: 'Vardhman Composites India Pvt. Ltd.',
  brand: 'BVW',
  phone: '+91-98961-15358',
  email: 'info@bvwindia.com',
  street: 'Plot no 109-110, Sector 3, HSIIDC',
  city: 'Karnal',
  region: 'Haryana',
  postalCode: '132001',
  country: 'IN',
  latitude: 29.6857,
  longitude: 76.9905,
  sameAs: [
    'https://instagram.com/bvwindia',
    'https://www.facebook.com/bvwindiaa',
    'https://x.com/BvwIndia',
    'https://www.linkedin.com/company/bvwindia/',
  ],
}

type BuildArgs = {
  title: string
  description?: string
  path?: string
  image?: string
  keywords?: string[]
}

/** Builds consistent per-page Metadata: canonical + Open Graph + Twitter. */
export function buildMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = '/',
  image = OG_IMAGE,
  keywords,
}: BuildArgs): Metadata {
  const imageUrl = new URL(image, SITE_URL).href

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_SHORT_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

/** Organization / LocalBusiness structured data (site-wide). */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: ORG.legalName,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    image: `${SITE_URL}${OG_IMAGE}`,
    description: SITE_DESCRIPTION,
    email: ORG.email,
    telephone: ORG.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ORG.street,
      addressLocality: ORG.city,
      addressRegion: ORG.region,
      postalCode: ORG.postalCode,
      addressCountry: ORG.country,
    },
    sameAs: ORG.sameAs,
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  }
}

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: ORG.legalName,
    image: `${SITE_URL}${OG_IMAGE}`,
    url: SITE_URL,
    telephone: ORG.phone,
    email: ORG.email,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ORG.street,
      addressLocality: ORG.city,
      addressRegion: ORG.region,
      postalCode: ORG.postalCode,
      addressCountry: ORG.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ORG.latitude,
      longitude: ORG.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: ORG.sameAs,
  }
}

export function productJsonLd(p: {
  name: string
  description: string
  images: string[]
  slug: string
  category: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    image: p.images.map((src) => `${SITE_URL}${encodeURI(src)}`),
    category: p.category,
    url: `${SITE_URL}/products/${p.slug}`,
    brand: { '@type': 'Brand', name: 'BVW' },
    manufacturer: { '@id': `${SITE_URL}/#organization` },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  }
}
