import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'
import IndustriesPageContent from '@/components/industries-page-content'
import JsonLd from '@/components/json-ld'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Industries We Serve',
  description:
    'From residential and commercial to healthcare, hospitality, government and infrastructure — discover how BVW’s WPC & UPVC products serve every sector.',
  path: '/industries',
})

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <main>
        <JsonLd data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
        ])} />
        <PageHero
          eyebrow="Industries"
          title="Serving Diverse Sectors"
          subtitle="BVW products power construction across every major industry vertical — engineered for the demands of each space we serve."
        />
        <IndustriesPageContent />
      </main>
      <Footer />
    </>
  )
}
