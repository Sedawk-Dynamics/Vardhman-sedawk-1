import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'
import ProductsPageContent from '@/components/products-page-content'
import JsonLd from '@/components/json-ld'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Products — WPC & UPVC Building Solutions',
  description:
    'Explore BVW WPC doors, frames, decking, cladding, boards, jali, louvers, profiles and mouldings, plus UPVC windows and UPVC pipes & fittings.',
  path: '/products',
})

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main>
        <JsonLd data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ])} />
        <PageHero
          eyebrow="Products"
          title="Engineered for Excellence"
          subtitle="A complete range of WPC and UPVC products — termite-proof, waterproof and built for a lifetime of low-maintenance performance."
        />
        <ProductsPageContent />
      </main>
      <Footer />
    </>
  )
}
