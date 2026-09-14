import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Instagram, Navigation } from 'lucide-react'

const products = [
  'WPC Doors', 'WPC Frames', 'WPC Decking', 'WPC Cladding', 'WPC Boards',
  'WPC Jali', 'WPC Sun Shade Facade Louvers', 'WPC Profiles', 'WPC Mouldings', 'UPVC Windows', 'UPVC Pipes & Fittings',
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Industries', href: '/industries' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Clients', href: '/clients' },
  { label: 'Our Team', href: '/about#team' },
  { label: 'Contact', href: '/contact' },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/bvwindia', icon: <Instagram size={16} /> },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/bvwindiaa',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/BvwIndia',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/bvwindia/',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#0e1c2f] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">

          {/* Brand */}
          <div>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bvw%20logo%20png-1jce7kt517XIU42ieBYqpsYj9BWk56.png"
              alt="BVW Logo"
              width={140}
              height={55}
              className="object-contain mb-4"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Vardhman Composites India manufactures premium WPC profiles and UPVC pipes & fittings,
              delivering innovation and durability for modern infrastructure.
            </p>
            <p className="text-[#14a84b] text-xs font-semibold tracking-widest uppercase">
              Save Green · Live Green
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#14a84b] transition-colors"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/70 text-sm hover:text-[#14a84b] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14a84b] inline-block" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-5">Our Products</h3>
            <ul className="space-y-2.5">
              {products.map((p) => (
                <li key={p}>
                  <Link href="/products" className="text-white/70 text-sm flex items-center gap-2 hover:text-[#14a84b] transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1a5dab] inline-block" />
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#14a84b] mt-0.5 shrink-0" />
                <div>
                  <span className="text-white/70 text-sm leading-relaxed">
                    Plot no 109-110, Sector 3, HSIIDC,<br />Karnal - 132001, Haryana
                  </span>
                  <a
                    href="https://maps.app.goo.gl/Z3hXDENSDSmmtbSS7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[#14a84b] text-xs font-semibold hover:gap-2.5 transition-all"
                  >
                    <Navigation size={13} />
                    Get Directions
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#14a84b] shrink-0" />
                <a href="tel:9896115358" className="text-white/70 text-sm hover:text-[#14a84b] transition-colors">
                  +91 98961 15358
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#14a84b] shrink-0" />
                <a href="mailto:info@bvwindia.com" className="text-white/70 text-sm hover:text-[#14a84b] transition-colors">
                  info@bvwindia.com
                </a>
              </li>
              <li className="text-white/60 text-sm">Mon–Sat: 9:00 AM – 6:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-white/30 text-xs">
          <p>&copy; {new Date().getFullYear()} Vardhman Composites India Pvt. Ltd. All rights reserved.</p>
          <p>GST: 06AARFV0977C1ZW &nbsp;|&nbsp; Designed by Webelio</p>
        </div>
      </div>
    </footer>
  )
}
