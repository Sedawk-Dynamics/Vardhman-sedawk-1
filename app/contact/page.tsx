import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'
import ContactSection from '@/components/contact-section'
import JsonLd from '@/components/json-ld'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact BVW — WPC & UPVC Manufacturer in Karnal',
  description:
    'Get in touch with BVW for product enquiries, custom orders, bulk supply and partnership opportunities. Call, email or send us a message.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <JsonLd data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])} />
        <PageHero
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="We’d love to hear about your project. Reach us by phone, email or the form below."
        />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
