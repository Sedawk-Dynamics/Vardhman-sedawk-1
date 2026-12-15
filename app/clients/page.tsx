import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'
import ClientsSection from '@/components/clients-section'
import JsonLd from '@/components/json-ld'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Our Clients — WPC & UPVC Projects Across India',
  description:
    'Trusted by leading real estate developers, builders and government projects across India. See the clients and partners who rely on BVW.',
  path: '/clients',
})

export default function ClientsPage() {
  return (
    <>
      <Navbar />
      <main>
        <JsonLd data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Clients', path: '/clients' },
        ])} />
        <PageHero
          eyebrow="Clients"
          title="Our Clients & Partners"
          subtitle="The developers, builders and institutions who build with BVW."
        />
        <ClientsSection />
      </main>
      <Footer />
    </>
  )
}
