import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ArrowLeft, MapPin, MessageCircle, Phone, Download } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ProductImageCarousel from '@/components/product-image-carousel'
import JsonLd from '@/components/json-ld'
import { products, getProduct, productWhatsApp } from '@/lib/products'
import { buildMetadata, productJsonLd, breadcrumbJsonLd } from '@/lib/seo'

/** Trims a description to ~155 characters on a word boundary for search snippets. */
function metaDescription(text: string, max = 155) {
  if (text.length <= max) return text
  return text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[\s,.;:—-]+$/, '') + '…'
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return { title: 'Product' }
  return buildMetadata({
    title: `${product.name} Manufacturer in India`,
    description: metaDescription(product.desc),
    path: `/products/${product.slug}`,
    image: product.images[0],
  })
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3)

  return (
    <>
      <JsonLd
        data={[
          productJsonLd({
            name: product.name,
            description: product.desc,
            images: product.images,
            slug: product.slug,
            category: product.categoryLabel,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <section className="bg-[#f5f2ec] py-16 dark:bg-[#0a1322] md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <Link
              href="/products"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#14a84b] transition-colors hover:text-[#0f8a3c] dark:text-[#3ddc84]"
            >
              <ArrowLeft size={16} />
              Back to Products
            </Link>

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Image(s) */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-[#f0ede6] dark:bg-[#0f1d31]">
                <ProductImageCarousel images={product.images} alt={product.name} priority />
              </div>

              {/* Detail */}
              <div>
                <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#14a84b] dark:text-[#3ddc84]">
                  <span className="h-px w-8 bg-current" />
                  {product.categoryLabel}
                </span>
                <h1 className="mb-5 font-serif text-3xl text-foreground md:text-5xl">{product.name}</h1>
                <p className="mb-6 leading-relaxed text-muted-foreground">{product.desc}</p>

                <ul className="mb-8 space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-foreground/85">
                      <Check size={18} className="mt-0.5 shrink-0 text-[#14a84b] dark:text-[#3ddc84]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {product.specifications && (
                  <section aria-labelledby="product-specifications" className="mb-8 rounded-xl border border-border bg-card p-5">
                    <h2 id="product-specifications" className="mb-3 font-serif text-xl text-foreground">
                      Brochure Specifications
                    </h2>
                    <dl className="divide-y divide-border text-sm">
                      {product.specifications.map(({ label, value }) => (
                        <div key={label} className="grid gap-1 py-2.5 last:pb-0 sm:grid-cols-[minmax(7rem,1fr)_2fr] sm:gap-4">
                          <dt className="font-semibold text-foreground">{label}</dt>
                          <dd className="text-muted-foreground">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                <div className="mb-8 flex items-start gap-3 rounded-xl border border-border bg-card p-5">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#1a5dab]" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground/80">Applications: </span>
                    {product.applications}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:min-h-12 [&>a]:text-center [&>a>svg]:shrink-0">
                  <a
                    href={productWhatsApp(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1eb955]"
                  >
                    <MessageCircle size={16} />
                    Enquire on WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#0e1c2f] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#14a84b] dark:bg-[#14a84b] dark:hover:bg-[#0f8a3c]"
                  >
                    <Phone size={16} />
                    Get a Quote
                  </Link>
                  {product.brochure && (
                    <a
                      href={encodeURI(product.brochure)}
                      download
                      className="flex items-center justify-center gap-2 rounded-full border border-[#0e1c2f] px-7 py-3.5 text-sm font-semibold text-[#0e1c2f] transition-colors hover:bg-[#0e1c2f] hover:text-white dark:border-[#3ddc84] dark:text-[#3ddc84] dark:hover:bg-[#3ddc84] dark:hover:text-[#0a1322]"
                    >
                      <Download size={16} />
                      Download Brochure
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related products */}
        {related.length > 0 && (
          <section className="bg-background py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="mb-8 font-serif text-2xl text-foreground md:text-3xl">Related Products</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/products/${r.slug}`}
                    className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={encodeURI(r.images[0])} alt={r.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-lg text-foreground transition-colors group-hover:text-[#14a84b] dark:group-hover:text-[#3ddc84]">
                        {r.name}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
