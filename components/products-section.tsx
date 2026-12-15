'use client'

import { useCallback, useState, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { products as catalogue } from '@/lib/products'

const productHref = (name: string) => {
  const match = catalogue.find((p) => p.name === name)
  return match ? `/products/${match.slug}` : '/products'
}

type ProductItem = {
  id: number
  name: string
  desc: string
  images: string[]
  tag: string
}

const products: ProductItem[] = [
  {
    id: 1,
    name: 'WPC Doors',
    desc: 'Premium WPC doors built for durability, termite & water resistance, and long-lasting performance.',
    images: ['/products/WPC-Door1.jpeg', '/products/WPC-Door2.jpeg'],
    tag: 'Bestseller',
  },
  {
    id: 2,
    name: 'WPC Frames',
    desc: 'Rot-free WPC door & window frames that never warp, crack or absorb moisture.',
    images: ['/products/WPC Frames1.jpeg', '/products/WPC Frames2.jpeg'],
    tag: 'Popular',
  },
  {
    id: 3,
    name: 'WPC Decking',
    desc: 'Anti-slip, weather-resistant decking ideal for terraces, poolsides, gardens and rooftops.',
    images: ['/products/WPC Decking1.jpeg', '/products/WPC Decking2.jpeg'],
    tag: 'Premium',
  },
  {
    id: 4,
    name: 'WPC Cladding',
    desc: 'Weatherproof WPC cladding that gives facades the warmth of natural wood, maintenance-free.',
    images: ['/products/WPC-Cadling1.png', '/products/WPC-Cadling2.png'],
    tag: 'Popular',
  },
  {
    id: 5,
    name: 'WPC Boards',
    desc: 'High-density, waterproof WPC boards — a durable substitute for plywood and MDF.',
    images: ['/products/WPC Boards1.jpeg', '/products/WPC Boards2.jpeg'],
    tag: 'Versatile',
  },
  {
    id: 6,
    name: 'WPC Jali',
    desc: 'Decorative WPC jali screens that add privacy and ventilation with zero upkeep.',
    images: ['/products/WPC jali1.jpeg', '/products/WPC jali2.jpeg', '/products/WPC jali3.jpeg'],
    tag: 'Trending',
  },
  {
    id: 7,
    name: 'WPC Sun Shade Facade Louvers',
    desc: 'Architectural WPC louvers that shade facades, cut heat and glare, and add striking linear character.',
    images: ['/products/WPC Sun shade Louvers.jpeg', '/products/WPC Louvers.jpeg'],
    tag: 'New',
  },
  {
    id: 8,
    name: 'WPC Profiles',
    desc: 'Versatile WPC profiles and sections — a waterproof, termite-proof alternative to timber battens.',
    images: ['/images/product-wpc-flooring.jpg'],
    tag: 'Reliable',
  },
  {
    id: 12,
    name: 'WPC Hollow Profiles',
    desc: 'Lightweight WPC hollow profiles — strong, waterproof and termite-proof sections at a lower weight and cost.',
    images: ['/products/WPC Hollow Profiles1.jpeg', '/products/WPC Hallow Profiles2.jpeg'],
    tag: 'New',
  },
  {
    id: 9,
    name: 'WPC Mouldings',
    desc: 'Decorative WPC mouldings and trims with the finish of carved wood, without the warping.',
    images: ['/products/wpc-moulding.webp', '/products/Wpc-moulding2.webp'],
    tag: 'Premium',
  },
  {
    id: 10,
    name: 'UPVC Windows',
    desc: 'Energy-efficient UPVC windows offering insulation, noise reduction and modern aesthetics.',
    images: ['/products/UPVC-Window.webp', '/products/Upvc-window2.jpg'],
    tag: 'Featured',
  },
  {
    id: 11,
    name: 'UPVC Pipes & Fittings',
    desc: 'Corrosion-free UPVC pipes & fittings for leak-proof water supply, drainage and irrigation.',
    images: ['/products/UPVC-pipes-fitting.webp', '/products/UPVC Pipe Fitting1.jpg'],
    tag: 'Reliable',
  },
]

function CardImages({ images, name, tag }: { images: string[]; name: string; tag: string }) {
  const [idx, setIdx] = useState(0)
  const multi = images.length > 1

  useEffect(() => {
    if (!multi) return
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3200)
    return () => clearInterval(t)
  }, [multi, images.length])

  return (
    <div className="relative overflow-hidden aspect-[4/5] bg-[#f0ede6] dark:bg-[#0f1d31]">
      {images.map((src, i) => (
        <Image
          key={src}
          src={encodeURI(src)}
          alt={name}
          fill
          className={`object-contain transition-all duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e1c2f]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <span
        className="absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-full"
        style={{ background: 'linear-gradient(135deg, #14a84b, #1a5dab)' }}
      >
        {tag}
      </span>

      {/* Carousel dots */}
      {multi && (
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show image ${i + 1} of ${name}`}
              className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-5 bg-white' : 'w-1.5 bg-white/60 hover:bg-white/80'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProductsSection() {
  const autoplay = Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [autoplay]
  )

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <section id="products" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="inline-flex items-center gap-3 text-[#14a84b] dark:text-[#3ddc84] text-xs tracking-[0.3em] font-semibold uppercase mb-4">
              <span className="h-px w-8 bg-[#14a84b] dark:bg-[#3ddc84]" />
              Our Products
              <span className="h-px w-8 bg-[#14a84b] dark:bg-[#3ddc84]" />
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance">
              Engineered for Excellence
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={scrollPrev}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-[#14a84b] hover:border-[#14a84b] hover:text-white transition-all text-foreground"
              aria-label="Previous product"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              className="w-11 h-11 rounded-full bg-[#14a84b] text-white flex items-center justify-center hover:bg-[#0f8a3c] transition-all"
              aria-label="Next product"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                className="flex-none w-[85vw] sm:w-[60%] lg:w-[42%] xl:w-[31%]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-2xl dark:hover:shadow-black/40 transition-all duration-400 hover:-translate-y-1 h-full flex flex-col">
                  {/* Image(s) */}
                  <CardImages images={product.images} name={product.name} tag={product.tag} />

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-semibold text-foreground text-base mb-2">{product.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{product.desc}</p>
                    <Link
                      href={productHref(product.name)}
                      aria-label={`Learn more about ${product.name}`}
                      className="flex items-center gap-1.5 text-[#14a84b] dark:text-[#3ddc84] text-sm font-semibold hover:gap-2.5 transition-all group/btn"
                    >
                      Learn More
                      <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View all */}
        <div className="flex justify-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#0e1c2f] dark:bg-[#14a84b] text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-[#14a84b] dark:hover:bg-[#0f8a3c] transition-colors group"
          >
            View All Products
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
