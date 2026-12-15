'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Phone, Mail, Navigation } from 'lucide-react'

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left — Google Map (50%) */}
        <div className="relative min-h-[360px] lg:min-h-[560px]">
          <iframe
            title="BVW Vardhman Composites India location"
            src="https://www.google.com/maps?q=Vardhman%20Composites%20Plot%20109-110%20Sector%203%20HSIIDC%20Karnal%20132001%20Haryana&output=embed"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        {/* Right — content (50%) */}
        <div className="relative flex items-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <Image src="/images/cta-bg.jpg" alt="Sustainable Architecture" fill className="object-cover" />
            <div className="absolute inset-0 bg-[#0e1c2f]/90" />
          </div>

          <motion.div
            className="relative z-10 mx-auto w-full max-w-xl px-6 py-16 md:px-12 md:py-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#14a84b]">
              <span className="h-px w-8 bg-[#14a84b]" />
              Get In Touch
            </span>
            <h2 className="mb-6 text-balance font-serif text-3xl leading-tight text-white md:text-5xl">
              Ready to Build Something
              <span className="italic text-[#14a84b]"> Extraordinary?</span>
            </h2>
            <p className="mb-8 leading-relaxed text-white/60">
              Partner with Vardhman Composites India for premium WPC and UPVC solutions. Our team of
              experts is ready to customize solutions for your project requirements.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a
                href="tel:+919896115358"
                className="flex items-center justify-center gap-2 rounded-full bg-[#14a84b] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#0f8a3c] hover:shadow-lg hover:shadow-[#14a84b]/30"
              >
                <Phone size={16} />
                Call Us: +91 98961 15358
              </a>
              <a
                href="mailto:info@bvwindia.com"
                className="flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                <Mail size={16} />
                Email Us
              </a>
              <a
                href="https://maps.app.goo.gl/i4HNDWQFa49g7uB48"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                <Navigation size={16} />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
