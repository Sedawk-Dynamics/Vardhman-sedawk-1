'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Navigation, CheckCircle2, AlertCircle } from 'lucide-react'

const WEB3FORMS_KEY = '853217fb-f9a7-4925-a37f-42891dc7fb5d'

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')

    const formData = new FormData(form)
    formData.append('access_key', WEB3FORMS_KEY)
    formData.append('subject', 'New enquiry from BVW website')
    formData.append('from_name', 'BVW India Website')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#f5f2ec] dark:bg-[#0a1322]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-3 text-[#14a84b] dark:text-[#3ddc84] text-xs tracking-[0.3em] font-semibold uppercase mb-4">
            <span className="h-px w-8 bg-[#14a84b] dark:bg-[#3ddc84]" />
            Contact Us
            <span className="h-px w-8 bg-[#14a84b] dark:bg-[#3ddc84]" />
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance mb-4">
            Let&apos;s Start a Conversation
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Reach out to our team for product enquiries, custom orders, and partnership opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-card rounded-2xl p-6 flex items-start gap-4 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#14a84b]/10 flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-[#14a84b]" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Our Address</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Plot no 109-110, Sector 3, HSIIDC,<br />Karnal - 132001, Haryana, India
                </p>
                <a
                  href="https://maps.app.goo.gl/i4HNDWQFa49g7uB48"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[#14a84b] dark:text-[#3ddc84] text-sm font-semibold hover:gap-2.5 transition-all"
                >
                  <Navigation size={14} />
                  Get Directions
                </a>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 flex items-start gap-4 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#14a84b]/10 flex items-center justify-center shrink-0">
                <Phone size={20} className="text-[#14a84b]" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Phone & WhatsApp</p>
                <a href="tel:9896115358" className="text-muted-foreground text-sm hover:text-[#14a84b] transition-colors block">
                  +91 98961 15358
                </a>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 flex items-start gap-4 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#14a84b]/10 flex items-center justify-center shrink-0">
                <Mail size={20} className="text-[#14a84b]" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Email</p>
                <a href="mailto:info@bvwindia.com" className="text-muted-foreground text-sm hover:text-[#14a84b] transition-colors block">
                  info@bvwindia.com
                </a>
                <a href="mailto:admin@bvwindia.com" className="text-muted-foreground text-sm hover:text-[#14a84b] transition-colors block">
                  admin@bvwindia.com
                </a>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 flex items-start gap-4 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#14a84b]/10 flex items-center justify-center shrink-0">
                <Clock size={20} className="text-[#14a84b]" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">Working Hours</p>
                <p className="text-muted-foreground text-sm">Monday – Saturday: 9:00 AM – 6:00 PM</p>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            className="bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-sm"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-semibold text-xl text-foreground mb-6">Send an Enquiry</h3>
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              {/* Honeypot (spam protection) */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="fname" className="text-sm font-medium text-foreground">Full Name</label>
                  <input
                    id="fname"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14a84b]/40 bg-[#f5f2ec] dark:bg-[#16233a] text-foreground placeholder:text-muted-foreground transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14a84b]/40 bg-[#f5f2ec] dark:bg-[#16233a] text-foreground placeholder:text-muted-foreground transition-all"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14a84b]/40 bg-[#f5f2ec] dark:bg-[#16233a] text-foreground placeholder:text-muted-foreground transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="product" className="text-sm font-medium text-foreground">Product of Interest</label>
                <select
                  id="product"
                  name="product"
                  className="border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14a84b]/40 bg-[#f5f2ec] dark:bg-[#16233a] text-foreground placeholder:text-muted-foreground transition-all"
                >
                  <option value="">Select a product...</option>
                  <option>WPC Doors</option>
                  <option>WPC Frames</option>
                  <option>WPC Decking</option>
                  <option>WPC Cladding</option>
                  <option>WPC Boards</option>
                  <option>WPC Jali</option>
                  <option>WPC Sun Shade Facade Louvers</option>
                  <option>WPC Profiles</option>
                  <option>WPC Mouldings</option>
                  <option>UPVC Windows</option>
                  <option>UPVC Pipes & Fittings</option>
                  <option>Custom Solution</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about your project requirements..."
                  className="border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14a84b]/40 bg-[#f5f2ec] dark:bg-[#16233a] text-foreground placeholder:text-muted-foreground resize-none transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-[#14a84b] text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-[#0f8a3c] transition-all hover:shadow-lg hover:shadow-[#14a84b]/20 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
              </button>

              {status === 'success' && (
                <p className="flex items-center gap-2 text-sm font-medium text-[#14a84b] dark:text-[#3ddc84]">
                  <CheckCircle2 size={16} />
                  Thank you! Your enquiry has been sent — we&apos;ll get back to you shortly.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400">
                  <AlertCircle size={16} />
                  Something went wrong. Please try again or email us directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Split-screen map */}
        <motion.div
          className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Left — details */}
          <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
            <span className="inline-flex items-center gap-2 text-[#14a84b] dark:text-[#3ddc84] text-xs tracking-[0.3em] font-semibold uppercase">
              <span className="h-px w-8 bg-current" />
              Visit Us
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-foreground">Find Us on the Map</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Plot no 109-110, Sector 3, HSIIDC,<br />Karnal - 132001, Haryana, India
            </p>
            <a
              href="https://maps.app.goo.gl/i4HNDWQFa49g7uB48"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#14a84b] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f8a3c]"
            >
              <Navigation size={15} />
              Get Directions
            </a>
          </div>

          {/* Right — embedded map */}
          <div className="relative min-h-[320px] w-full">
            <iframe
              title="BVW Vardhman Composites India location"
              src="https://www.google.com/maps?q=Vardhman%20Composites%20Plot%20109-110%20Sector%203%20HSIIDC%20Karnal%20132001%20Haryana&output=embed"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
