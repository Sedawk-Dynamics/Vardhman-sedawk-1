'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  ShieldCheck,
  Droplets,
  Sun,
  Sparkles,
  Leaf,
  Hammer,
} from 'lucide-react'

const journey = [
  { year: '2000', title: 'The Beginning', text: 'Started with a UPVC manufacturing unit, laying the foundation for our journey in building materials.' },
  { year: '2005', title: 'Expanding UPVC', text: 'Strengthened our UPVC manufacturing capabilities and continued expanding production.' },
  { year: '2010', title: 'Entering WPC', text: 'Expanded into WPC manufacturing and launched BVW — Best Value Wood, with a vision to create a better alternative to conventional wood.' },
  { year: '2015', title: 'Growing WPC', text: 'Expanded our WPC capabilities and explored new applications and possibilities.' },
  { year: '2017', title: 'Karnal', text: 'Shifted our WPC manufacturing operations to Karnal, Haryana, creating the foundation for the next phase of growth.' },
  { year: '2026', title: 'Building What’s Next', text: 'Today, BVW offers a growing portfolio of WPC and UPVC solutions, backed by 800 tonnes/month manufacturing capacity, 500+ projects and a growing presence across India and international markets.' },
]

const benefits = [
  { icon: ShieldCheck, title: 'Termite & Borer Proof', desc: 'Never attracts termites, borers or fungus — unlike natural timber.' },
  { icon: Droplets, title: '100% Waterproof', desc: 'Fully water and moisture resistant; perfect for baths, kitchens and exteriors.' },
  { icon: Sun, title: 'Weather & UV Resistant', desc: 'Withstands rain, heat and sun without warping, fading or cracking.' },
  { icon: Sparkles, title: 'Low Maintenance', desc: 'No polishing, painting or sealing — just wipe clean and it lasts for years.' },
  { icon: Leaf, title: 'Eco-Friendly', desc: 'Recyclable, tree-saving composites that cut waste — Save Green, Live Green.' },
  { icon: Hammer, title: 'Durable & Long-Lasting', desc: 'High-density material built for strength, stability and a long service life.' },
]

export default function AboutPageContent() {
  return (
    <>
      {/* Company story */}
      <section className="overflow-hidden bg-background py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/about-bg.jpg" alt="Vardhman Composites manufacturing" fill className="object-cover" />
              <div className="absolute bottom-6 left-6 rounded-xl bg-[#0e1c2f]/90 px-6 py-4 backdrop-blur-sm">
                <p className="text-3xl font-bold leading-none text-white">16+</p>
                <p className="mt-1 text-xs text-white/60">Years of Excellence</p>
              </div>
            </div>
            <div
              className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-2xl"
              style={{ background: 'linear-gradient(135deg, #14a84b33, #1a5dab33)' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="mb-5 font-serif text-3xl text-foreground md:text-4xl">Who Are We</h2>
            <p className="mb-5 leading-relaxed text-muted-foreground">
              BVW (Best Value Wood) was established in 2010 with a clear purpose — to help
              preserve the environment by creating a better alternative to conventional wood. As a
              pioneer in WPC, BVW has built its journey around the belief that modern spaces can
              achieve the look, functionality and versatility of wood without relying entirely on
              natural wood. Save Green Live Green is the philosophy that represents this purpose
              and continues to guide the brand.
            </p>
            <p className="mb-5 leading-relaxed text-muted-foreground">
              With 16+ years of experience in WPC and 26+ years of experience in UPVC,
              BVW has developed extensive experience in manufacturing solutions for modern
              interior, exterior and building applications. Our product portfolio includes WPC
              Doors, WPC Door Frames, WPC Decking, WPC Cladding, WPC Boards, WPC
              Jali, WPC Sunshades, Façade Louvers, WPC Profiles, WPC Hollow Profiles,
              WPC Mouldings, UPVC Windows, and UPVC Pipes &amp; Fittings.
            </p>
            <p className="mb-5 leading-relaxed text-muted-foreground">
              Our manufacturing facility in Karnal, Haryana has a manufacturing capacity of 800
              tonnes per month, enabling us to cater to the requirements of our growing market.
              With ISO certification and a focus on quality and consistency, we continue to
              manufacture products designed for a wide range of applications and backed by
              warranty.
            </p>
            <p className="mb-5 leading-relaxed text-muted-foreground">
              Over the years, BVW has completed 500+ projects and developed a growing
              network of dealers and distributors across Pan India. Our products are also
              exported to international markets including Europe, Singapore and Canada. This
              growing presence reflects the trust placed in BVW by customers and business
              partners across different markets.
            </p>
            <p className="mb-5 leading-relaxed text-muted-foreground">
              Today, BVW is more than a WPC brand. We are building a WPC, interior, exterior
              and UPVC solutions brand with a larger ambition — to make BVW a household
              name for wood-replacement solutions. Our vision is to become the name people
              think of when looking for an alternative to wood, offering solutions that combine
              the appeal of wood with the advantages of modern materials.
            </p>
            <p className="mb-5 leading-relaxed text-muted-foreground">
              At BVW, our journey is driven by the same purpose with which we began: to create
              better alternatives, preserve the environment and contribute towards a future
              where choosing an alternative to conventional wood is a natural choice.
            </p>
            <p className="font-semibold text-foreground">
              BVW — Best Value Wood
              <br />
              Save Green Live Green
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="bg-[#f5f2ec] py-20 dark:bg-[#0a1322] md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-14 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#14a84b] dark:text-[#3ddc84]">
              <span className="h-px w-8 bg-current" />
              Our Journey
              <span className="h-px w-8 bg-current" />
            </span>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">Milestones That Define Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journey.map((m, i) => (
              <motion.div
                key={m.year}
                className="rounded-2xl border border-border bg-card p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #14a84b, #1a5dab)' }}
                >
                  {m.year}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{m.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-14 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#14a84b] dark:text-[#3ddc84]">
              <span className="h-px w-8 bg-current" />
              Product Quality &amp; Benefits
              <span className="h-px w-8 bg-current" />
            </span>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">Built to Outperform</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((v, i) => (
              <motion.div
                key={v.title}
                className="group rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-black/40"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #14a84b, #1a5dab)' }}
                >
                  <v.icon size={22} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability commitment */}
      <section className="relative overflow-hidden bg-[#0e1c2f] py-20 md:py-24">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #14a84b, transparent)' }}
        />
        <motion.div
          className="relative mx-auto max-w-3xl px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Leaf size={40} strokeWidth={1.6} className="mx-auto mb-6 text-[#3ddc84]" />
          <h2 className="mb-5 font-serif text-3xl text-white md:text-4xl">Save Green, Live Green</h2>
          <p className="leading-relaxed text-white/70">
            Sustainability isn&apos;t a slogan for us — it&apos;s engineered into every product. By replacing
            natural timber with durable, recyclable composites, BVW helps conserve forests, reduce waste and
            lower the lifetime cost of building. Choosing BVW means choosing materials that protect both your
            project and the planet.
          </p>
        </motion.div>
      </section>
    </>
  )
}
