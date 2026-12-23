export type HamperCategory = 'gifting' | 'mama' | 'wellness'

export type OccasionTag =
  | 'Corporate & Teams'
  | 'Festive & Diwali'
  | 'Wedding & Return'
  | 'New Mother & Baby'
  | 'Self-Care & Wellness'
  | 'VIP & Appreciation'

export interface HamperProduct {
  id: string
  number: string
  name: string
  slug: string
  image: string
  price: number
  priceDisplay: string
  tier: string
  category: HamperCategory
  tagline: string
  contents: string[]
  packaging: string
  ideal: string[]
  occasions: OccasionTag[]
  recipients: string[]
  hasFood: boolean
  featured?: boolean
  leadTime: string
  moqNote: string
}

export interface SpecialCollection {
  id: string
  slug: string
  number: string
  name: string
  subtitle?: string
  startingPriceLine: string
  priceBreakdown: string[]
  moqLine: string
  items: string[]
  idealFor: string[]
  whatsappPrompt: string
}

export const WHATSAPP_NUMBER = '919790578153'
export const CONTACT_EMAIL = 'vinorohampers@gmail.com'
export const FOUNDER_NAME = 'Indumathi P.'
export const FOUNDER_ROLE = 'Founder & Elegance Alchemist'
export const STUDIO_LOCATION = 'Mugappair, Chennai, Tamil Nadu'
export const ALLERGEN_NOTE = 'Allergen note: May contain nuts, honey, millet, and dairy.'
export const DISPATCH_NOTE = 'Standard: 4–5 working days · Branded orders: 6–7 working days'
export const PAYMENT_TERMS_NOTE =
  'Chennai: 50% advance & 50% on delivery · Pan-India (30+): full payment before dispatch'
export const DELIVERY_CHARGE_NOTE =
  'Delivery charges depend on distance and are confirmed in your quote.'

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const hampers: HamperProduct[] = [
  {
    id: 'little-joy-box',
    number: '01',
    name: 'The Little Joy Box',
    slug: 'the-little-joy-box',
    image: '/images/little-joy-wide.webp',
    price: 599,
    priceDisplay: '₹599',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: 'Small gift. Big feeling.',
    contents: [
      'Millet Laddoo',
      'Seed Pen',
      'Scented Candle',
      'Personalised Handwritten Card',
    ],
    packaging: 'Small Bamboo Basket, Net Covering, Ribbon, Personalised Name Card',
    ideal: ['Festive Tokens', 'Patient Gifts', 'Thank-you Gifts', 'Individual Gifting'],
    occasions: ['Festive & Diwali', 'Wedding & Return', 'Corporate & Teams'],
    recipients: ['Colleagues', 'Guests', 'Patients', 'Friends'],
    hasFood: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Minimum 10 hampers for bulk pricing & customisation; individual requests welcome.',
  },
  {
    id: 'wellness-whisper',
    number: '02',
    name: 'The Wellness Whisper',
    slug: 'the-wellness-whisper',
    image: '/images/wellness-whisper.jpg',
    price: 799,
    priceDisplay: '₹799',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: 'Because wellbeing is the greatest gift.',
    contents: [
      'Nutri 70 Protein Mix',
      'Pearl Base Whitening Face Wash',
      'Beetroot Lip Balm',
      'Neem Comb',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket, Net Covering, Ribbon, Personalised Name Tag',
    ideal: ['Patient Gifting', 'Wellness Coaches', 'Gyms', 'Nutritionists', 'Self-care Gifting'],
    occasions: ['Self-Care & Wellness', 'Corporate & Teams'],
    recipients: ['Fitness Enthusiasts', 'Patients', 'Wellness Clients', 'Friends'],
    hasFood: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Minimum 10 hampers for bulk customisation; individual requests welcome.',
  },
  {
    id: 'sweet-soul',
    number: '03',
    name: 'The Sweet Soul',
    slug: 'the-sweet-soul',
    image: '/images/sweet-soul.jpg',
    price: 999,
    priceDisplay: '₹999',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: "Tamil Nadu's sweetest stories — gifted.",
    contents: [
      'Millet Laddoo',
      'Dates Chocolate / Brownie',
      'Nutri 70 Protein Mix',
      'Pure Honey',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket, Net Covering, Ribbon, Personalised Name Tag',
    ideal: ['Festive Gifting', 'Wedding Return Gifts', 'Client Appreciation', 'Diwali Gifting'],
    occasions: ['Festive & Diwali', 'Wedding & Return', 'VIP & Appreciation'],
    recipients: ['Families', 'Wedding Guests', 'Clients', 'Hosts'],
    hasFood: true,
    featured: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Minimum 10 hampers for bulk orders; 30+ eligible for Pan-India bulk delivery.',
  },
  {
    id: 'desk-darling',
    number: '04',
    name: 'The Desk Darling',
    slug: 'the-desk-darling',
    image: '/images/desk-darling-wide.webp',
    price: 1499,
    priceDisplay: '₹1,499',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: 'For the one who builds empires from their desk.',
    contents: [
      'Bamboo Diary',
      'Bamboo Pen',
      'Calendar Pen Stand',
      'Bamboo Keychain',
      'Scented Candle',
      'Personalised Handwritten Card',
    ],
    packaging: 'Kraft Box, Jute Ribbon, Personalised Name Tag',
    ideal: ['Corporate Gifting', 'Employee Onboarding', 'Work Anniversaries', "Teachers' Day"],
    occasions: ['Corporate & Teams', 'VIP & Appreciation'],
    recipients: ['Employees', 'New Hires', 'Educators', 'Founders'],
    hasFood: false,
    featured: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Logo branding & customisation available from 10+ hampers.',
  },
  {
    id: 'glow-ritual',
    number: '05',
    name: 'The Glow Ritual',
    slug: 'the-glow-ritual',
    image: '/images/glow-ritual.jpg',
    price: 1999,
    priceDisplay: '₹1,999',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: 'Her everyday ritual, beautifully elevated.',
    contents: [
      'Pearl Base Whitening Face Wash',
      'Face Mist',
      'Kumkumadi Cream',
      'Beetroot Lip Balm',
      'Bamboo Comb',
      'Bamboo Hand Towel',
      'Terracotta Foot Scrubber',
      'Pure Honey',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket, Net Covering, Ribbon, Personalised Name Tag',
    ideal: ["Women's Day", 'Bridal Gifting', 'Women Entrepreneur Appreciation', 'Spa Clients'],
    occasions: ['Self-Care & Wellness', 'Wedding & Return', 'Corporate & Teams'],
    recipients: ['Her', 'Bridesmaids', 'Women Leaders', 'Spa Clients'],
    hasFood: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Minimum 10 hampers for corporate branding; individual gifting available.',
  },
  {
    id: 'nature-lover',
    number: '06',
    name: 'The Nature Lover',
    slug: 'the-nature-lover',
    image: '/images/nature-lover-wide.webp',
    price: 2499,
    priceDisplay: '₹2,499',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: 'For the one who chooses to live intentionally.',
    contents: [
      'Bamboo Water Bottle / Bamboo Coffee Mug',
      'Bamboo Hand Towel',
      'Scented Candle',
      'Pure Honey',
      'Nutri 70 Protein Mix',
      'Seed Pen',
      'Plantable Planner',
      'Terracotta Foot Scrubber',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket, Jute Ribbon, Personalised Name Tag',
    ideal: ['Corporate Gifting', 'Event Return Gifts', 'Hotel VIP Gifting', 'Eco-conscious Clients'],
    occasions: ['Corporate & Teams', 'VIP & Appreciation', 'Self-Care & Wellness'],
    recipients: ['Eco-Conscious Leaders', 'Hotel VIPs', 'Event Speakers', 'Clients'],
    hasFood: true,
    featured: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Logo branding available on 10+ orders; Pan-India bulk delivery for 30+.',
  },
  {
    id: 'royal-tamil',
    number: '07',
    name: 'The Royal Tamil',
    slug: 'the-royal-tamil',
    image: '/images/royal-tamil.jpg',
    price: 2999,
    priceDisplay: '₹2,999',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: "Tamil Nadu's soul — curated for the ones who matter most.",
    contents: [
      'Millet Laddoo',
      'Nutri 70 Protein Mix',
      'Dates Chocolate',
      'Pure Honey',
      'Premium Cashews',
      'Bamboo Water Bottle / Bamboo Coffee Mug',
      'Bamboo Hand Towel',
      'Terracotta Foot Scrubber',
      'Scented Candle',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket, Jute Ribbon, Personalised Name Tag',
    ideal: ['Conference Delegates', 'VIP Clients', 'Premium Corporate Gifting', 'NRI Gifting'],
    occasions: ['VIP & Appreciation', 'Corporate & Teams', 'Festive & Diwali'],
    recipients: ['Executives', 'Conference Delegates', 'NRI Guests', 'Key Accounts'],
    hasFood: true,
    featured: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Pan-India bulk delivery unlocked for 30+ hampers; custom branding from 10+.',
  },
  {
    id: 'vinoro-signature',
    number: '08',
    name: 'The Vinoro Signature',
    slug: 'the-vinoro-signature',
    image: '/images/vinoro-signature.jpg',
    price: 3999,
    priceDisplay: '₹3,999',
    tier: 'Gift Collection',
    category: 'gifting',
    tagline: 'When ordinary is simply not an option.',
    contents: [
      'Premium Cashews',
      'Premium Almonds',
      'Premium Pistachios',
      'Raisins',
      'Millet Ladoo',
      'Nutri 70 Protein Mix',
      'Kumkumadi Cream',
      'Face Mist (Ready to go Kit)',
      'Pearl Base Whitening Face Wash',
      'Beetroot Lip Balm',
      'Bamboo Water Bottle / Bamboo Coffee Mug',
      'Bamboo Hand Towel',
      'Scented Candle',
      'Terracotta Foot Scrubber',
      'Cork Diary',
      'Seed Pen',
      'Personalised Handwritten Card',
    ],
    packaging: 'Premium Basket, Jute Ribbon, Personalised Name Tag',
    ideal: ['Bespoke VIP Gifting', 'Top Client Appreciation', 'Luxury Corporate Gifting', 'Wedding VIP Gifts'],
    occasions: ['VIP & Appreciation', 'Wedding & Return', 'Corporate & Teams', 'Festive & Diwali'],
    recipients: ['Board Members', 'Wedding VIPs', 'Top Clients', 'Founders'],
    hasFood: true,
    featured: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Includes custom name tag, bulk branding from 10+, and Pan-India bulk delivery for 30+.',
  },
  {
    id: 'nourish-box',
    number: '09',
    name: 'The Nourish Box',
    slug: 'the-nourish-box',
    image: '/images/nourish-box-wide.webp',
    price: 2199,
    priceDisplay: '₹2,199',
    tier: 'The Mumma Collection',
    category: 'mama',
    tagline: 'For the mother who gives everything — this is for her.',
    contents: [
      '3-in-1 Nursing Cover',
      'Nutri 70 Protein Mix',
      'Pure Honey',
      'Millet Laddoo',
      'Bamboo Hand Towel',
      'Scented Candle',
      'Terracotta Foot Scrubber',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket, Net Covering, Ribbon, Personalised Name Tag',
    ideal: ['Baby Shower', 'New Mother Gifting', "Women's Wellness"],
    occasions: ['New Mother & Baby', 'Self-Care & Wellness'],
    recipients: ['New Mothers', 'Expecting Moms', 'Sisters & Friends'],
    hasFood: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Available for individual delivery in Chennai & bulk baby shower orders.',
  },
  {
    id: 'moms-edition',
    number: '10',
    name: "Mom's Edition",
    slug: 'moms-edition',
    image: '/images/moms-edition.jpg',
    price: 3999,
    priceDisplay: '₹3,999',
    tier: 'The Mumma Collection',
    category: 'mama',
    tagline: 'The most complete gift a new mother could ever receive.',
    contents: [
      '3-in-1 Nursing Cover',
      'Nutri 70 Protein Mix',
      'Pure Honey',
      'Millet Laddoo',
      'Premium Cashews',
      'Premium Almonds',
      'Premium Pistachios',
      'Raisins',
      'Bamboo Hand Towel',
      'Scented Candle',
      'Cork Diary',
      'Seed Pen',
      'Terracotta Foot Scrubber',
      'Massage Comb',
      'Personalised Handwritten Card',
    ],
    packaging: 'Premium Basket with Jute Ribbon & Personalised Name Tag',
    ideal: ['Baby Shower', 'New Mother Premium Gifting'],
    occasions: ['New Mother & Baby', 'VIP & Appreciation'],
    recipients: ['New Mothers', 'Expecting Moms', 'Family Milestones'],
    hasFood: true,
    featured: true,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Includes personalised handwritten card and Chennai doorstep delivery.',
  },
  {
    id: 'gentlemans-wellness-kit',
    number: '11',
    name: "The Gentleman's Wellness Kit",
    slug: 'the-gentlemans-wellness-kit',
    image: '/images/gentlemans-wellness.jpg',
    price: 1999,
    priceDisplay: '₹1,999',
    tier: 'Wellness Collection',
    category: 'wellness',
    tagline: 'Crafted for the man who takes care of himself.',
    contents: [
      'Aloe with Vitamin E Bead Shower Gel',
      'Bamboo Beard Comb',
      'Bamboo Pocket Comb',
      'Bamboo Razor',
      'Bamboo Cotton Buds',
      'Bamboo Toothbrush',
      'Bamboo Hand Towel',
      'Massage Comb',
      'Terracotta Foot Scrubber',
      'Personalised Handwritten Card',
    ],
    packaging: 'Cotton Canvas Pouch with Zipper, Personalised Name Tag',
    ideal: ["Men's Gifting", "Father's Day", 'Corporate Male Employee Gifting', 'Birthdays', 'Groomsmen Gifts'],
    occasions: ['Self-Care & Wellness', 'Corporate & Teams', 'Wedding & Return'],
    recipients: ['Him', 'Groomsmen', 'Fathers', 'Male Team Members'],
    hasFood: false,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Canvas pouch supports custom company monogram or event tag (10+ MOQ).',
  },
  {
    id: 'her-wellness-kit',
    number: '12',
    name: 'The Her Wellness Kit',
    slug: 'the-her-wellness-kit',
    image: '/images/her-wellness.jpg',
    price: 1999,
    priceDisplay: '₹1,999',
    tier: 'Wellness Collection',
    category: 'wellness',
    tagline: 'Everything she needs, beautifully packaged.',
    contents: [
      'Pearl Base Whitening Face Wash',
      'Face Mist',
      'Kumkumadi Cream',
      'Beetroot Lip Balm',
      'Bamboo Comb',
      'Bamboo Cotton Buds',
      'Bamboo Toothbrush',
      'Bamboo Hand Towel',
      'Massage Comb',
      'Terracotta Foot Scrubber',
      'Personalised Handwritten Card',
    ],
    packaging: 'Cotton Canvas Pouch with Zipper, Personalised Name Tag',
    ideal: ["Women's Day", 'Bridesmaid Gifts', 'Self-care Gifting', 'Corporate Women Employee Gifting', 'Birthdays'],
    occasions: ['Self-Care & Wellness', 'Wedding & Return', 'Corporate & Teams'],
    recipients: ['Her', 'Bridesmaids', 'Women Employees', 'Friends'],
    hasFood: false,
    leadTime: DISPATCH_NOTE,
    moqNote: 'Available for individual orders & custom corporate Women’s Day gifting.',
  },
]

export const SPECIAL_COLLECTIONS: SpecialCollection[] = [
  {
    id: 'green-gifting',
    slug: 'green-gifting-collection',
    number: '01',
    name: 'The Green Gifting Collection',
    subtitle: 'Jute Wrapped Planters',
    startingPriceLine: 'Starts from ₹249 per planter',
    priceBreakdown: ['Starts from ₹249 per planter'],
    moqLine: 'Minimum 10 pieces. Customisation extra.',
    items: [
      'Single Succulent Jute Planter',
      'Mini Succulent Garden (Mixed Succulents)',
      'Jute Wrapped Planter with Message Tag',
      'Customised Logo Planter',
      'Bulk Return Gift Planters',
    ],
    idealFor: [
      'Return Gifts',
      'Baby Shower & Wedding Favours',
      'Employee Appreciation',
      'Client Gifts',
      'Conference & Event Giveaways',
      'Housewarming',
      'Festive Gifting',
      'Corporate Desk Gifts',
      'Eco-friendly Gifting',
    ],
    whatsappPrompt:
      'Hello Vinoro Hampers! I am interested in The Green Gifting Collection (Jute Wrapped Planters, starting ₹249/planter, min 10 pieces). Please share options and customisation details.',
  },
  {
    id: 'essential-edit',
    slug: 'essential-edit',
    number: '02',
    name: 'The Essential Edit',
    subtitle: 'Corporate & Event Everyday Essentials',
    startingPriceLine: 'Starts from ₹99 per piece · Gift sets from ₹699',
    priceBreakdown: [
      'Starts from ₹99 per piece (pens, keychains)',
      'Gift sets from ₹699',
    ],
    moqLine: 'Minimum 10 pieces. Customisation extra.',
    items: ['Diary', 'Pen', 'Wallet', 'Card Holder', 'Keychain', 'Gift Set'],
    idealFor: [
      'Employee Joining Kits',
      'Employee Appreciation',
      'Conference Gifts',
      'Seminar & Event Giveaways',
      'Client Gifts',
      'Dealer & Distributor Gifts',
      'Sales Team Gifts',
      'Festival Gifting',
      'Corporate Events',
      'Promotional Gifting',
    ],
    whatsappPrompt:
      'Hello Vinoro Hampers! I am interested in The Essential Edit (pens/keychains from ₹99, gift sets from ₹699, min 10 pieces). Please share available styles and customisation details.',
  },
  {
    id: 'legacy-collection',
    slug: 'legacy-collection',
    number: '03',
    name: 'The Legacy Collection',
    subtitle: 'Trophies, Awards & Recognition Keepsakes',
    startingPriceLine: 'Medals from ₹99 · Acrylic awards from ₹399',
    priceBreakdown: [
      'Medals start from ₹99',
      'Acrylic awards from ₹399',
      'Crystal and shield trophies: Price on request',
    ],
    moqLine: 'Minimum 10 pieces. Customisation extra.',
    items: [
      'Crystal Trophy',
      'Shield Trophy',
      'Acrylic Award',
      'Medal',
      'Recognition Plaque',
      'Memento',
    ],
    idealFor: [
      'Annual Day',
      'Employee Recognition',
      'Performance Awards',
      'Leadership Awards',
      'Sales Achievement',
      'Conferences',
      'Appreciation',
      'Retirement',
      'Milestone Celebrations',
      'Team Awards',
    ],
    whatsappPrompt:
      'Hello Vinoro Hampers! I am interested in The Legacy Collection (Medals from ₹99, Acrylic awards from ₹399, Crystal/Shield trophies on request, min 10 pieces). Please share details.',
  },
]

export const CUSTOM_PACKAGING_OPTIONS = [
  'Small Bamboo Basket, Net Covering, Ribbon, Personalised Name Card',
  'Basket, Net Covering, Ribbon, Personalised Name Tag',
  'Basket, Jute Ribbon, Personalised Name Tag',
  'Premium Basket, Jute Ribbon, Personalised Name Tag',
  'Kraft Box, Jute Ribbon, Personalised Name Tag',
  'Cotton Canvas Pouch with Zipper, Personalised Name Tag',
  'Jute Wrapped Planter / Corporate Gift Box / Award Box',
]

export const IMPACT_PILLARS = [
  {
    metric: '100%',
    label: 'Eco-Conscious Packaging',
    detail: 'Bamboo baskets, kraft boxes, jute wraps, and cotton canvas pouches crafted to be reused.',
  },
  {
    metric: 'Women-Led',
    label: 'SHG & Artisan Sourced',
    detail: 'Supporting Tamil Nadu women artisans, SHGs, potters, and small-batch food makers.',
  },
  {
    metric: '24 Hours',
    label: 'Dedicated Quote SLA',
    detail: 'Every enquiry receives tailored curation options, distance-based delivery charges, and pricing within 24 hours.',
  },
  {
    metric: '4–5 / 6–7 Days',
    label: 'On-Time Dispatch',
    detail: 'Standard: 4–5 working days · Branded orders: 6–7 working days. Chennai delivery & Pan-India bulk delivery (30+).',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'What is the Minimum Order Quantity (MOQ) for Vinoro hampers and collections?',
    a: 'Bulk customisation, logo branding, Green Gifting planters, Essential Edit items, and Legacy Collection awards start at 10 pieces per order (customisation extra). Individual gift hampers are also available on request.',
  },
  {
    q: 'Where do you deliver, what are delivery charges, and what are dispatch timelines?',
    a: 'We deliver to all areas of Chennai for individual and bulk orders, and ship across India (Pan-India bulk delivery) for 30 hampers or more through a trusted courier partner. Delivery charges depend on distance and are confirmed in your quote before payment. Standard hampers dispatch in 4–5 working days; branded or customised orders dispatch in 6–7 working days after payment and design approval.',
  },
  {
    q: 'What are your payment terms for Chennai and Pan-India orders?',
    a: 'For Chennai orders: 50% advance to confirm your order and 50% on delivery. For Pan-India bulk orders (30+ hampers): full payment before dispatch. We accept UPI and bank transfer.',
  },
  {
    q: 'Can we customise products, packaging, or check food allergens?',
    a: 'Yes — we curate hampers around your occasion, recipient, preference, and budget. Click any Customise on WhatsApp button (+91 97905 78153) to tell us what you need. Food hampers may contain nuts, honey, millet, dairy, and other allergens; storage and best-before details are shared with every order.',
  },
]
