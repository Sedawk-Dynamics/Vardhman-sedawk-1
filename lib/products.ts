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
  specifications?: { label: string; value: string }[]
}

export const products: Product[] = [
  {
    slug: 'wpc-doors',
    name: 'WPC Doors',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'BVW solid WPC doors have a wood-look finish and can be ordered in custom sizes with matching door frames.',
    images: ['/products/WPC-Door1.jpeg', '/products/WPC-Door2.jpeg'],
    brochure: '/pdf/WPC DOORS.pdf',
    features: [
      'Solid WPC construction',
      'Waterproof and termite-proof',
      'Factory-finished CNC designs available',
    ],
    applications: 'Door installations with matching WPC frames.',
    specifications: [
      { label: 'Thickness', value: '30 or 35 mm' },
      { label: 'Standard size', value: '2,100 ? 900 mm' },
      { label: 'Density', value: '650 kg/m?' },
      { label: 'Finishes', value: 'Laminated, painted or raw WPC. Solid colours in PU or Duco finish.' },
    ],
  },
  {
    slug: 'wpc-frames',
    name: 'WPC Frames',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'BVW solid WPC door frames come in four standard profiles and can be ordered in custom lengths to match BVW doors.',
    images: ['/products/WPC Frames1.jpeg', '/products/WPC Frames2.jpeg'],
    brochure: '/pdf/WPC DOOR FRAMES.pdf',
    features: [
      'Solid WPC construction',
      'Waterproof and termite-proof',
      'Can be cut, sawn, nailed, painted or polished',
    ],
    applications: 'Door openings fitted with matching BVW doors.',
    specifications: [
      { label: 'Profiles', value: '75 ? 50, 100 ? 50, 125 ? 65 or 150 ? 65 mm' },
      { label: 'Standard length', value: '2.4 m' },
      { label: 'Density', value: '900 kg/m?' },
      { label: 'Finishes', value: 'Ivory, solid PU or Duco colours, and teak or wenge laminate.' },
    ],
  },
  {
    slug: 'wpc-decking',
    name: 'WPC Decking',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'BVW WPC decking combines a natural timber look with weather resistance for residential and commercial outdoor spaces.',
    images: ['/products/WPC Decking1.jpeg', '/products/WPC Decking2.jpeg'],
    brochure: '/pdf/WPC DECKING.pdf',
    features: [
      'Natural wood appearance',
      'Painted finish available',
      'Designed for quick installation',
    ],
    applications: 'Outdoor decks for homes and commercial spaces, including patios and poolside areas shown in the catalogue.',
    specifications: [
      { label: 'Catalogue ranges', value: 'Patio Deck, BVW Deck, 3D Deck and DIY Deck' },
    ],
  },
  {
    slug: 'wpc-cladding',
    name: 'WPC Cladding',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'BVW WPC cladding is a co-extruded exterior panel system with a polymer cap, a timber-look finish and clip-strip installation.',
    images: ['/products/WPC-Cadling1.png', '/products/WPC-Cadling2.png'],
    brochure: '/pdf/WPC CLADDING.pdf',
    features: [
      'Composite of 40% natural timber and 60% recycled polymer',
      'Polymer cap designed for outdoor conditions',
      'Horizontal, vertical or diagonal installation',
    ],
    applications: 'Exterior fa?ades, siding and wall cladding.',
    specifications: [
      { label: 'Flute panel', value: '219 ? 25 mm' },
      { label: 'Cladding panel', value: '218 ? 25 mm' },
      { label: 'Wall panel', value: '163 ? 20 mm' },
      { label: 'Standard length', value: '2.4 m. Custom lengths available for projects.' },
    ],
  },
  {
    slug: 'wpc-boards',
    name: 'WPC Boards',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'BVW solid WPC boards come in four standard thicknesses. They can be cut, sawn, nailed, painted or CNC-machined.',
    images: ['/products/WPC Boards1.jpeg', '/products/WPC Boards2.jpeg'],
    brochure: '/pdf/WPC BOARD.pdf',
    features: [
      'Solid WPC construction',
      'Waterproof and termite-proof',
      'Custom lengths, widths and factory-finished CNC designs available',
    ],
    applications: 'Wall panels, ceilings, partitions, kitchen cabinets, signage, display boards and exhibition panels.',
    specifications: [
      { label: 'Thickness', value: '5, 8, 12 or 18 mm' },
      { label: 'Standard size', value: '2,100 ? 900 mm' },
      { label: 'Density', value: '650 kg/m?' },
      { label: 'Finishes', value: 'Laminated, painted or raw WPC. Solid colours in PU or Duco finish.' },
    ],
  },
  {
    slug: 'wpc-jali',
    name: 'WPC Jali',
    category: 'wpc',
    categoryLabel: 'Wood Plastic Composite',
    desc: 'BVW CNC-cut WPC jali panels are available in custom dimensions and a range of decorative patterns for interiors and exteriors.',
    images: ['/products/WPC jali1.jpeg', '/products/WPC jali2.jpeg', '/products/WPC jali3.jpeg'],
    brochure: '/pdf/WPC JALI.pdf',
    features: [
      'CNC-cut patterns in multiple designs',
      'Waterproof and termite-proof',
      'Can be cut, sawn, nailed or painted',
    ],
    applications: 'Decorative screens and panels for interior and exterior spaces.',
    specifications: [
      { label: 'Thickness', value: '12?35 mm' },
      { label: 'Standard length', value: '2.4 m' },
      { label: 'Dimensions', value: 'Custom' },
      { label: 'Colours', value: 'White and ivory standard. Custom solid colours in Duco or PU finish on request.' },
    ],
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
