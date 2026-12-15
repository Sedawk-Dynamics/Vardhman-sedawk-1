import { Download, FileText } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PageHero from '@/components/page-hero'
import JsonLd from '@/components/json-ld'
import { products } from '@/lib/products'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'WPC Brochure & Catalogue Downloads',
  description:
    'Download BVW catalogues for WPC doors, door frames, decking, cladding, boards and jali, plus SPC flooring and technical specifications.',
  path: '/downloads',
})

const documents = [
  ...products.flatMap(({ name, brochure }) => brochure ? [{ name, file: brochure }] : []),
  { name: 'WPC Pergola', file: '/pdf/WPC PERGOLA.pdf' },
  { name: 'SPC Flooring', file: '/pdf/SPC FLOORING.pdf' },
  { name: 'VCI Mica Catalogue', file: '/pdf/VCI MICA FOLDER.pdf' },
  { name: 'Wudkulture Technical Data Specifications', file: '/pdf/Wudkulture(Technical Data Specification).pdf' },
]

export default function DownloadsPage() {
  return (
    <>
      <Navbar />
      <main>
        <JsonLd data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Downloads', path: '/downloads' },
        ])} />
        <PageHero
          eyebrow="Downloads"
          title="Product Brochures & Catalogues"
          subtitle="Download BVW product catalogues and technical specifications in PDF format."
        />
        <section className="bg-background py-16 md:py-24" aria-labelledby="download-heading">
          <div className="mx-auto max-w-7xl px-6">
            <h2 id="download-heading" className="mb-8 font-serif text-3xl text-foreground">
              Available PDFs
            </h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map(({ name, file }) => (
                <li key={file} className="flex flex-col items-start gap-5 rounded-2xl border border-border bg-card p-6">
                  <h3 className="flex items-start gap-3 font-serif text-xl text-foreground">
                    <FileText size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-[#14a84b] dark:text-[#3ddc84]" />
                    {name}
                  </h3>
                  <a
                    href={encodeURI(file)}
                    download
                    aria-label={`Download ${name} PDF`}
                    className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0f8a3c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e1c2f] sm:w-auto"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download PDF
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
