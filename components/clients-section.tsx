'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Star } from 'lucide-react'
import AuroraField, { GLASS, GlassCard, Coin } from './aurora-field'

// Esteemed clients. `domain` (when set) loads a live logo from the web; on failure it
// gracefully falls back to the branded monogram, so a card is never broken.
type Client = { name: string; abbr: string; domain?: string }

const clients: Client[] = [
  { name: 'NBCC', abbr: 'NB', domain: 'nbccindia.com' },
  { name: 'DDA', abbr: 'DDA', domain: 'dda.gov.in' },
  { name: 'PWD, Delhi', abbr: 'PWD' },
  { name: 'DTTDC', abbr: 'DT' },
  { name: 'IDCO, Odisha', abbr: 'ID', domain: 'idco.in' },
  { name: 'Larsen & Toubro Ltd', abbr: 'L&T', domain: 'larsentoubro.com' },
  { name: 'Reliance Industries Ltd', abbr: 'RIL', domain: 'ril.com' },
  { name: 'IOCL', abbr: 'IOC', domain: 'iocl.com' },
  { name: 'BL Infra Pvt Ltd', abbr: 'BL' },
  { name: 'Tewatia Construction Pvt Ltd', abbr: 'TC' },
  { name: 'Signature Global Group', abbr: 'SG', domain: 'signatureglobal.in' },
  { name: 'Wave City Projects', abbr: 'WC', domain: 'wavecity.in' },
  { name: 'AGI India', abbr: 'AGI' },
  { name: 'Ashiana Housing Ltd', abbr: 'AH', domain: 'ashianahousing.com' },
  { name: 'Royal Green Realty Ltd', abbr: 'RG', domain: 'royalgreenrealty.com' },
  { name: 'Home & Soul Ltd', abbr: 'HS' },
  { name: 'Fusion Builtech', abbr: 'FB', domain: 'fusionbuildtech.com' },
  { name: 'Express Builders', abbr: 'EB' },
  { name: 'Phoenix Developers, Hyderabad', abbr: 'PD' },
  { name: 'IIT Guwahati', abbr: 'IIT', domain: 'iitg.ac.in' },
  { name: 'IIT Tirupati', abbr: 'IIT', domain: 'iittp.ac.in' },
  { name: 'AIIMS Raipur', abbr: 'AR', domain: 'aiimsraipur.edu.in' },
  { name: 'AIIMS Bathinda', abbr: 'AB', domain: 'aiimsbathinda.edu.in' },
  { name: 'AIIMS Darbhanga', abbr: 'AD' },
  { name: 'Avighna India Ltd, Mumbai', abbr: 'AI' },
  { name: 'Shishukunj International School, Indore', abbr: 'SI' },
  { name: 'Sai International School, Bhubaneswar', abbr: 'SA' },
  { name: 'Utkal Hospital, Bhubaneswar', abbr: 'UH' },
  { name: 'B P Infra Projects Ltd, Ranchi', abbr: 'BP' },
]

const testimonials = [
  {
    text: "BVW's WPC products have significantly elevated the quality and aesthetics of our projects. Their customization options and consistent delivery make them a preferred partner.",
    author: 'Rajesh Kumar',
    role: 'Senior Architect, Metro Architects',
  },
  {
    text: 'The UPVC pipes and fittings from Vardhman Composites have proven excellent in our residential complexes. Quality is top-notch and after-sales support is exceptional.',
    author: 'Priya Sharma',
    role: 'Project Manager, Greenfield Builders',
  },
  {
    text: "We've been using BVW's WPC cladding for our commercial facades for 3 years. The durability and weather resistance has exceeded our expectations completely.",
    author: 'Amit Verma',
    role: 'Director, Verma Construction Co.',
  },
]

const stats = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '10', label: 'Sectors' },
  { value: 'Pan-India', label: 'Presence' },
]

function ClientCard({ client }: { client: Client }) {
  const [failed, setFailed] = useState(false)
  const showLogo = client.domain && !failed

  return (
    <div className={`flex h-32 flex-col items-center justify-center gap-3 ${GLASS} px-4 py-5`}>
      <div className="flex h-12 items-center justify-center">
        {showLogo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://logo.clearbit.com/${client.domain}`}
            alt={`${client.name} logo`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="max-h-11 max-w-[130px] object-contain"
          />
        ) : (
          <Coin abbr={client.abbr} size={46} />
        )}
      </div>
      <span className="line-clamp-2 text-center text-[11px] font-semibold leading-tight text-foreground/80">
        {client.name}
      </span>
    </div>
  )
}

function initialsOf(name: string) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2)
}

function Testimonial({ t, feature }: { t: (typeof testimonials)[number]; feature?: boolean }) {
  return (
    <GlassCard className="h-full p-7 md:p-8">
      <span aria-hidden className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #14a84b, #1a5dab, transparent)' }} />
      <span
        aria-hidden
        className="pointer-events-none absolute right-5 top-1 select-none bg-gradient-to-br from-[#14a84b] to-[#1a5dab] bg-clip-text font-serif leading-none text-transparent opacity-30"
        style={{ fontSize: feature ? 96 : 72 }}
      >
        &ldquo;
      </span>
      <div className="mb-4 flex gap-1">
        {[0, 1, 2, 3, 4].map((k) => (
          <Star key={k} size={14} className="fill-[#c8a84b] text-[#c8a84b]" />
        ))}
      </div>
      <p className={`relative italic leading-relaxed text-foreground/80 ${feature ? 'text-xl font-light md:text-2xl' : 'text-sm'}`}>
        &ldquo;{t.text}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Coin abbr={initialsOf(t.author)} size={40} />
        <div>
          <p className="text-sm font-semibold text-foreground">{t.author}</p>
          <p className="text-xs text-muted-foreground">{t.role}</p>
        </div>
      </div>
    </GlassCard>
  )
}

export default function ClientsSection() {
  const reduced = useReducedMotion()

  return (
    <section id="clients" className="relative overflow-hidden bg-background py-24 md:py-32">
      <AuroraField />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0e1c2f] to-transparent dark:from-[#0a1322]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#14a84b] dark:text-[#3ddc84]">
            <span className="h-px w-8 bg-current" />
            Our Esteemed Clients
            <span className="h-px w-8 bg-current" />
          </span>
          <h2 className="mb-4 text-balance font-serif text-4xl text-foreground md:text-5xl">
            Trusted by Industry{' '}
            <span className="relative inline-block">
              Leaders
              <motion.span
                aria-hidden
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full"
                style={{ background: 'linear-gradient(90deg,#14a84b,#1a5dab)' }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={reduced ? { duration: 0 } : { duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </h2>
          <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground">
            From leading real estate developers to government projects, BVW is the preferred choice for
            those who demand quality and reliability.
          </p>
        </motion.div>

        {/* Client logo wall */}
        <div className="mb-20 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {clients.map((c, i) => (
            <motion.div
              key={c.name}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduced ? { duration: 0 } : { duration: 0.4, delay: Math.min(i * 0.03, 0.4) }}
            >
              <ClientCard client={c} />
            </motion.div>
          ))}
        </div>

        {/* Divider + subhead */}
        <div className="mx-auto mb-10 flex max-w-xs items-center gap-4">
          <span className="h-px flex-1 bg-border" />
          <h3 className="whitespace-nowrap font-serif text-2xl text-foreground md:text-3xl">What Clients Say</h3>
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* Testimonials bento */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="md:col-span-7">
            <Testimonial t={testimonials[0]} feature />
          </div>
          <div className="flex flex-col gap-6 md:col-span-5">
            <Testimonial t={testimonials[1]} />
            <Testimonial t={testimonials[2]} />
          </div>
        </motion.div>

        {/* Closing stat strip */}
        <motion.div
          className={`${GLASS} mx-auto mt-16 flex max-w-2xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-8 py-5`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-2xl tabular-nums text-foreground md:text-3xl">{s.value}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
