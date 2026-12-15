'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Star, ShieldCheck, Leaf } from 'lucide-react'

const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '800T', label: 'Monthly Production' },
  { value: '500+', label: 'Projects Delivered' },
  { value: 'Pan India', label: 'Presence' },
]

const chips = ['WPC Doors & Profiles', 'UPVC Windows', 'Pipes & Fittings']

const ease = [0.22, 1, 0.36, 1] as const

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background image with slow Ken Burns zoom */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: 'easeOut' }}
      >
        <Image src="/images/hero-bg.jpg" alt="Premium WPC & UPVC architecture" fill priority className="object-cover" />
      </motion.div>

      {/* Cinematic gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#08111f]/95 via-[#0e1c2f]/70 to-[#0e1c2f]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08111f] via-transparent to-[#08111f]/30" />
      {/* vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(120% 120% at 20% 30%, transparent 40%, rgba(4,10,18,0.6) 100%)' }}
      />

      {/* Floating depth orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #14a84b, transparent 70%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #1a5dab, transparent 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:py-32">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
          >
            <Leaf size={13} className="text-[#3ddc84]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80">
              Vardhman Composites India
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="mb-6 text-balance font-serif text-5xl leading-[1.05] text-white md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease }}
          >
            Building a{' '}
            <span className="bg-gradient-to-r from-[#3ddc84] via-[#14a84b] to-[#1a5dab] bg-clip-text italic text-transparent">
              Greener
            </span>
            <br />
            Tomorrow
          </motion.h1>

          {/* Subhead */}
          <motion.p
            className="mb-8 max-w-lg text-lg leading-relaxed text-white/70"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease }}
          >
            Premium WPC profiles and UPVC solutions crafted for architects, builders &amp;
            contractors across India — where innovation meets lasting durability.
          </motion.p>

          {/* Product chips */}
          <motion.div
            className="mb-9 flex flex-wrap gap-2.5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54, ease }}
          >
            {chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm"
              >
                {c}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.66, ease }}
          >
            <Link
              href="/products"
              className="group flex items-center gap-2 rounded-full bg-[#14a84b] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#14a84b]/30 transition-all hover:gap-3 hover:bg-[#0f8a3c] hover:shadow-xl hover:shadow-[#14a84b]/40"
            >
              Explore Products
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              Get a Quote
            </Link>

            {/* Trust chip */}
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((k) => (
                  <Star key={k} size={13} className="fill-[#c8a84b] text-[#c8a84b]" />
                ))}
              </div>
              <span className="text-xs text-white/60">Trusted across India</span>
            </div>
          </motion.div>
        </div>

        {/* Stats — glass cards */}
        <motion.div
          className="mt-16 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-4 md:gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-md transition-colors hover:border-[#14a84b]/40"
            >
              <div className="flex items-center gap-2">
                {i === 0 && <ShieldCheck size={16} className="text-[#3ddc84]" />}
                <p className="text-3xl font-bold text-white md:text-4xl">{s.value}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-white/50">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="/#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-widest text-white/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
      >
        <span>Scroll</span>
        <ChevronDown size={16} />
      </motion.a>
    </section>
  )
}
