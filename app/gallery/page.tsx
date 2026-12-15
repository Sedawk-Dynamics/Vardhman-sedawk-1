import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'
import GallerySection from '@/components/gallery-section'
import JsonLd from '@/components/json-ld'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Gallery — WPC & UPVC Products in Action',
  description:
    'Watch BVW’s premium WPC & UPVC craftsmanship in motion — from raw material to the finished product.',
  path: '/gallery',
})

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main>
        <JsonLd data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])} />
        <PageHero
          eyebrow="Gallery"
          title="See BVW in Action"
          subtitle="A closer look at our products and craftsmanship."
        />
        <GallerySection />
      </main>
      <Footer />
    </>
  )
}
