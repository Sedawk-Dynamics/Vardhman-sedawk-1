import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
}

const links = [
  { label: 'Browse Products', href: '/products' },
  { label: 'Download Brochures', href: '/downloads' },
  { label: 'Contact Us', href: '/contact' },
]

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="404"
          title="Page Not Found"
          subtitle="The page you are looking for may have moved or no longer exists."
        />
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-6">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#14a84b] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f8a3c]"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
