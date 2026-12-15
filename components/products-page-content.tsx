'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check, ArrowRight, FileText, MessageCircle, Download } from 'lucide-react'
import { wpcProducts, upvcProducts, productWhatsApp, type Product } from '@/lib/products'
import ProductImageCarousel from '@/components/product-image-carousel'

function ProductCard({ product, i }: { product: Product; i: number }) {
  return (
    <motion.div
      className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl dark:hover:shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.06 }}
    >
      {/* Image(s) */}
      <div className="relative overflow-hidden aspect-[4/5] bg-[#f0ede6] dark:bg-[#0f1d31]">
        <ProductImageCarousel
          images={product.images}
          alt={product.name}
          overlay={
            <Link
              href={`/products/${product.slug}`}
              aria-label={`View ${product.name}`}
              className="absolute inset-0 bg-gradient-to-t from-[#0e1c2f]/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
            />
          }
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-xl text-foreground mb-2">
          <Link href={`/products/${product.slug}`} className="transition-colors hover:text-[#14a84b] dark:hover:text-[#3ddc84]">
            {product.name}
          </Link>
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-5">{product.desc}</p>

        <ul className="space-y-2 mb-6">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
              <Check size={16} className="text-[#14a84b] dark:text-[#3ddc84] shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-auto grid auto-rows-fr gap-3 border-t border-border pt-5 min-[370px]:grid-cols-2 [&>a]:min-h-11 [&>a]:text-center [&>a>svg]:shrink-0">
          <Link
            href={`/products/${product.slug}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#14a84b] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f8a3c]"
          >
            <FileText size={15} />
            View Details
          </Link>
          <a
            href={productWhatsApp(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#128C3E] transition-colors hover:bg-[#25D366]/10 dark:text-[#3ddc84]"
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function ProductsPageContent() {
  return (
    <>
      {/* Page intro */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-3 text-[#14a84b] dark:text-[#3ddc84] text-xs tracking-[0.3em] font-semibold uppercase mb-4">
              <span className="h-px w-8 bg-current" />
              Our Product Range
              <span className="h-px w-8 bg-current" />
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance mb-5">
              Sustainable WPC &amp; UPVC Building Solutions
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              BVW manufactures a complete range of Wood Plastic Composite and UPVC products engineered
              to outperform conventional wood and metal. Every product is termite-proof, waterproof and
              built for a lifetime of low-maintenance performance — beautiful, durable and kind to the planet.
            </p>
            <Link
              href="/downloads"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0f8a3c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e1c2f]"
            >
              <Download size={16} aria-hidden="true" />
              Browse Brochures
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WPC Range */}
      <section id="wpc" className="scroll-mt-24 py-16 md:py-20 bg-[#f5f2ec] dark:bg-[#0a1322]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-3 text-[#14a84b] dark:text-[#3ddc84] text-xs tracking-[0.3em] font-semibold uppercase mb-4">
              <span className="h-px w-8 bg-current" />
              Wood Plastic Composite
              <span className="h-px w-8 bg-current" />
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance mb-4">
              WPC Range
            </h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              WPC blends reclaimed wood fibre with polymers to create products that look like timber but
              never rot, warp or invite termites. Recyclable and tree-saving, our WPC range is the smart,
              sustainable choice for interiors and exteriors alike.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wpcProducts.map((product, i) => (
              <ProductCard key={product.name} product={product} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* UPVC Range */}
      <section id="upvc" className="scroll-mt-24 py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-3 text-[#14a84b] dark:text-[#3ddc84] text-xs tracking-[0.3em] font-semibold uppercase mb-4">
              <span className="h-px w-8 bg-current" />
              Unplasticised PVC
              <span className="h-px w-8 bg-current" />
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance mb-4">
              UPVC Range
            </h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              Our UPVC windows are corrosion-free, energy-efficient and engineered to last — insulating
              profiles that cut energy bills and noise while delivering reliable, maintenance-light
              performance for modern buildings.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upvcProducts.map((product, i) => (
              <ProductCard key={product.name} product={product} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA band */}
      <section className="py-20 bg-[#0e1c2f] text-center">
        <motion.div
          className="max-w-2xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
            Need a custom solution?
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">
            From bespoke sizes and finishes to bulk project supply, our team will help you choose the
            right WPC or UPVC products for your requirements. Let&apos;s build something that lasts.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#14a84b] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#0f8a3c] transition-all"
          >
            Contact Our Team
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </>
  )
}
