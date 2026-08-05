import type { Metadata, Viewport } from 'next'
import { Manrope, Playfair_Display } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import WhatsAppButton from '@/components/whatsapp-button'
import JsonLd from '@/components/json-ld'
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  OG_IMAGE,
  organizationJsonLd,
  websiteJsonLd,
  localBusinessJsonLd,
} from '@/lib/seo'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '500', '600', '700', '800'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'BVW | Vardhman Composites India — Save Green, Live Green',
    template: '%s | BVW — Vardhman Composites India',
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: 'Vardhman Composites India Pvt. Ltd.' }],
  creator: 'Vardhman Composites India Pvt. Ltd.',
  publisher: 'Vardhman Composites India Pvt. Ltd.',
  category: 'Building Materials',
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'BVW | Vardhman Composites India',
    description: 'Premium WPC & UPVC solutions — Save Green, Live Green',
    url: '/',
    siteName: 'BVW India',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BVW | Vardhman Composites India',
    description: 'Premium WPC & UPVC solutions — Save Green, Live Green',
    images: [OG_IMAGE],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#14a84b' },
    { media: '(prefers-color-scheme: dark)', color: '#0a1322' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${playfair.variable}`}
    >
      <body className="font-sans antialiased bg-background">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd(), localBusinessJsonLd()]} />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  )
}