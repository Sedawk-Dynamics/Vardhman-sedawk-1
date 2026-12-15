'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutSection() {
  return (
    <section id="about" className="pt-24 md:pt-32 pb-14 md:pb-16 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-3 text-[#14a84b] dark:text-[#3ddc84] text-xs tracking-[0.3em] font-semibold uppercase mb-4">
            <span className="h-px w-8 bg-[#14a84b] dark:bg-[#3ddc84]" />
            About Us
            <span className="h-px w-8 bg-[#14a84b] dark:bg-[#3ddc84]" />
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance">
            Where Innovation Meets Durability
          </h2>
        </motion.div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <video
                src="/videos/gallery-1.mp4"
                poster="/images/about-bg.jpg"
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Badge */}
              <div className="absolute bottom-6 left-6 bg-[#0e1c2f]/90 backdrop-blur-sm rounded-xl px-6 py-4">
                <p className="text-white text-3xl font-bold leading-none">16+</p>
                <p className="text-white/60 text-xs mt-1">Years of Excellence</p>
              </div>
            </div>
            {/* Decorative accent */}
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl -z-10"
              style={{ background: 'linear-gradient(135deg, #14a84b33, #1a5dab33)' }}
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-5">
              A Trusted Name in <span className="text-[#14a84b]">WPC & UPVC</span> Solutions
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-5 text-base">
              BVW (Best Value Wood) was established in 2010 to create a better alternative to
              conventional wood. With 16+ years of experience in WPC and 26+ years in UPVC, we
              manufacture WPC doors, frames, decking, cladding, boards, jali and profiles, along with
              UPVC windows and UPVC pipes &amp; fittings.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-base">
              From our ISO-certified facility in Karnal, Haryana, with 800 tonnes/month capacity,
              we have completed 500+ projects for architects, builders, contractors, dealers and
              government clients across India, and export to Europe, Singapore and Canada.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#0e1c2f] dark:bg-[#14a84b] text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-[#14a84b] dark:hover:bg-[#0f8a3c] transition-colors"
            >
              Learn More About Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
