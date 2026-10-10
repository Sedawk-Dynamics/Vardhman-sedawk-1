export type Product = {
  slug: string
  name: string
  category: 'wpc' | 'upvc'
  categoryLabel: string
  desc: string
  images: string[]
  /** Path to the product brochure PDF in /public/pdf, if one exists */
  brochure?: string
  features: string[]
  applications: string
}

export const products: Product[] = [
  {
    slug: 'wpc-doors',
    name: 'WPC Doors',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Engineered Wood Plastic Composite doors that deliver the warmth of natural timber without any of its drawbacks. Built to stay perfectly intact in damp, humid and high-traffic environments where conventional wooden doors fail.',
    images: ['/products/WPC-Door1.jpeg', '/products/WPC-Door2.jpeg'],
    brochure: '/pdf/WPC DOORS.pdf',
    features: [
      '100% termite-proof and borer-proof',
      'Fully waterproof — ideal for bathrooms and wet areas',
      'Natural wood-like grain finish, ready for paint or laminate',
      'Fire-retardant grades available on request',
      'Lightweight yet dimensionally stable, easy to install',
    ],
    applications: 'Residential interiors, bathrooms, kitchens, hospitals, hotels, schools and commercial spaces.',
  },
  {
    slug: 'wpc-frames',
    name: 'WPC Frames',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'A precision-extruded replacement for traditional wooden chowkhats, our WPC frames pair perfectly with WPC doors for a complete, rot-free assembly. They will not warp, crack or absorb moisture over years of service.',
    images: ['/products/WPC Frames1.jpeg', '/products/WPC Frames2.jpeg'],
    brochure: '/pdf/WPC DOOR FRAMES.pdf',
    features: [
      'Immune to termites, fungus and moisture swelling',
      'No seasoning, splitting or warping over time',
      'Holds screws and hinges firmly like seasoned hardwood',
      'Consistent dimensions for a flush, gap-free fit',
      'Recyclable and eco-friendly — saves natural timber',
    ],
    applications: 'Door and window framing for homes, apartments, washrooms and institutional buildings.',
  },
  {
    slug: 'wpc-decking',
    name: 'WPC Decking',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Premium outdoor decking built to thrive in the harshest open-air conditions. Delivers the timeless appeal of timber decking with none of the splintering, cracking or annual upkeep.',
    images: ['/products/WPC Decking1.jpeg', '/products/WPC Decking2.jpeg'],
    brochure: '/pdf/WPC DECKING.pdf',
    features: [
      'Weatherproof and UV resistant for outdoor use',
      'Anti-slip, splinter-free surface — barefoot friendly',
      '100% waterproof and termite-proof',
      'Stays cooler and retains colour over years',
      'Eco-friendly, recyclable and low maintenance',
    ],
    applications: 'Terraces, balconies, poolside areas, gardens, rooftops and landscaped decks.',
  },
  {
    slug: 'wpc-cladding',
    name: 'WPC Cladding',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Weather-resistant exterior and interior cladding that transforms facades with the look of real wood. Engineered to endure rain, sun and temperature swings while keeping its colour and form year after year.',
    images: ['/products/WPC-Cadling1.png', '/products/WPC-Cadling2.png'],
    brochure: '/pdf/WPC CLADDING.pdf',
    features: [
      'Excellent weather and UV resistance — fade resistant',
      '100% waterproof, will not rot or attract termites',
      'Authentic wood-grain texture in multiple shades',
      'Low maintenance — no painting or sealing required',
      'Quick concealed-fix installation system',
    ],
    applications: 'Building facades, feature walls, porticos, elevations and accent interior walls.',
  },
  {
    slug: 'wpc-boards',
    name: 'WPC Boards',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'High-density multi-purpose WPC boards that serve as a durable, waterproof substitute for plywood and MDF. A versatile panel that machines, cuts and finishes like wood while resisting water and pests entirely.',
    images: ['/products/WPC Boards1.jpeg', '/products/WPC Boards2.jpeg'],
    brochure: '/pdf/WPC BOARD.pdf',
    features: [
      'Waterproof and moisture resistant — no swelling',
      'Termite-proof and rot-proof for long service life',
      'Accepts laminate, veneer, paint and CNC routing',
      'Stable, uniform density with smooth surface finish',
      'Low maintenance and fully recyclable',
    ],
    applications: 'Modular kitchens, wardrobes, cabinets, partitions, furniture and wall paneling.',
  },
  {
    slug: 'wpc-jali',
    name: 'WPC Jali',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Decorative WPC jali (lattice) screens that add privacy, ventilation and architectural character to any space. A maintenance-free alternative to carved wooden screens that withstands sun and rain effortlessly.',
    images: ['/products/WPC jali1.jpeg', '/products/WPC jali2.jpeg', '/products/WPC jali3.jpeg'],
    brochure: '/pdf/WPC JALI.pdf',
    features: [
      'Intricate patterns without the upkeep of carved wood',
      'Weather, UV and water resistant for outdoor use',
      'Termite-proof and rot-proof for lasting beauty',
      'Lightweight and simple to mount or partition',
      'Recyclable and environmentally responsible',
    ],
    applications: 'Privacy screens, partitions, balcony railings, facades, ceilings and garden dividers.',
  },
  {
    slug: 'wpc-sun-shade-facade-louvers',
    name: 'WPC Sun Shade Facade Louvers',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Architectural WPC louvers that shade facades, balconies and windows — cutting heat and glare while adding bold, linear character to elevations. Built to perform outdoors for years with zero upkeep.',
    images: ['/products/WPC Sun shade Louvers.jpeg', '/products/WPC Louvers.jpeg'],
    features: [
      'Reduces solar heat gain, glare and energy costs',
      'Weatherproof, UV-stable and fade resistant',
      'Termite-proof and 100% waterproof',
      'Clean wood-look finish in multiple profiles',
      'Engineered for secure, concealed facade fixing',
    ],
    applications: 'Building facades, balconies, pergolas, sunscreens, ventilated elevations and entrances.',
  },
  {
    slug: 'wpc-profiles',
    name: 'WPC Profiles',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Versatile WPC profiles and sections engineered as a durable, waterproof alternative to timber battens, rafters and framing — for both interiors and exteriors. Stable, strong and effortless to work with.',
    images: ['/images/product-wpc-flooring.jpg'],
    features: [
      'Waterproof, termite-proof and rot-proof',
      'Dimensionally stable — no warping or cracking',
      'Available in multiple sizes and sections',
      'Easy to cut, drill and fix just like wood',
      'Recyclable, eco-friendly and low maintenance',
    ],
    applications: 'Battens, rafters, framing, ceiling sections, pergolas and structural detailing.',
  },
  {
    slug: 'wpc-hollow-profiles',
    name: 'WPC Hollow Profiles',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Lightweight WPC hollow profiles that deliver the strength of solid sections at a lower weight and cost. Their hollow-core design keeps handling easy while staying fully waterproof, termite-proof and dimensionally stable.',
    images: ['/products/WPC Hollow Profiles1.jpeg', '/products/WPC Hallow Profiles2.jpeg'],
    features: [
      'Hollow-core design — strong yet lightweight',
      '100% waterproof and termite-proof',
      'Dimensionally stable — no warping or cracking',
      'Cost-effective alternative to solid timber sections',
      'Recyclable, eco-friendly and low maintenance',
    ],
    applications: 'Door and window sections, partitions, framing, panelling and structural detailing.',
  },
  {
    slug: 'wpc-mouldings',
    name: 'WPC Mouldings',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'Decorative WPC mouldings, beadings and trims that deliver the finish of carved wood without warping, cracking or termite damage — the perfect finishing touch for premium interiors.',
    images: ['/products/wpc-moulding.webp', '/products/Wpc-moulding2.webp'],
    features: [
      'Crisp, detailed profiles that hold their shape',
      'Moisture-proof and termite-proof for a lasting finish',
      'Paint- and laminate-ready surface',
      'Lightweight with quick, clean installation',
      'Durable, low-maintenance and recyclable',
    ],
    applications: 'Skirting, cornices, panel trims, door and window casings and decorative detailing.',
  },
  {
    slug: 'upvc-windows',
    name: 'UPVC Windows',
    category: 'upvc',
    categoryLabel: 'Unplasticised PVC',
    desc: 'Energy-efficient UPVC windows that combine sleek modern aesthetics with superior performance. Their multi-chambered profiles keep interiors comfortable and quiet while standing up to weather without corroding or fading.',
    images: ['/products/UPVC-Window.webp', '/products/Upvc-window2.jpg'],
    features: [
      'Excellent thermal insulation for energy savings',
      'Significant noise reduction for peaceful interiors',
      'Corrosion-free, rust-free and weatherproof',
      'Leak-proof, dust-proof multi-point sealing',
      'Low maintenance with a long service life',
    ],
    applications: 'Residential homes, apartments, villas, offices, hotels and commercial buildings.',
  },
  {
    slug: 'upvc-pipes-fittings',
    name: 'UPVC Pipes & Fittings',
    category: 'upvc',
    categoryLabel: 'Unplasticised PVC',
    desc: 'High-quality UPVC pipes and fittings engineered for reliable, leak-free fluid handling. A smooth interior bore keeps flow efficient while the corrosion-free material guarantees decades of dependable service.',
    images: ['/products/UPVC-pipes-fitting.webp', '/products/UPVC Pipe Fitting1.jpg'],
    features: [
      'Corrosion-free and chemical resistant',
      'Leak-proof, precision-engineered joints',
      'Smooth interior bore for unrestricted flow',
      'Lightweight and quick to install',
      'Long service life with minimal maintenance',
    ],
    applications: 'Plumbing, water supply, drainage, irrigation and industrial fluid systems.',
  },
]

export const wpcProducts = products.filter((p) => p.category === 'wpc')
export const upvcProducts = products.filter((p) => p.category === 'upvc')

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

// Shared WhatsApp enquiry link for a given product
export function productWhatsApp(name: string): string {
  const msg = `Hi BVW, I'm interested in ${name}. Please share more details.`
  return `https://wa.me/919896115358?text=${encodeURIComponent(msg)}`
}
