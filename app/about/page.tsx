import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'
import AboutPageContent from '@/components/about-page-content'
import MissionVisionSection from '@/components/mission-vision-section'
import JsonLd from '@/components/json-ld'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About Us — WPC & UPVC Manufacturer in Karnal',
  description:
    'Learn how BVW grew from UPVC manufacturing into a WPC and UPVC supplier with a Karnal facility, 500+ completed projects and customers across India and abroad.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <JsonLd data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])} />
        <PageHero
          eyebrow="About Us"
          title="Building a Greener Tomorrow, Since 2010"
          subtitle="Premium WPC profiles and UPVC solutions crafted with strength, aesthetics and sustainability at their core — trusted across India and beyond."
        />
        <AboutPageContent />
        <MissionVisionSection />
      </main>
      <Footer />
    </>
  )
}
