export type HamperCategory = 'gifting' | 'mama' | 'wellness'

export type OccasionTag =
  | 'Corporate & Teams'
  | 'Festive & Diwali'
  | 'Wedding & Return'
  | 'New Mother & Baby'
  | 'Self-Care & Wellness'
  | 'VIP & Appreciation'

export type ImpactTag =
  | 'Women SHG Sourced'
  | 'Zero-Plastic Packaging'
  | 'Plantable & Zero-Waste'
  | 'Traditional Millet Craft'
  | 'Artisan Botanicals'
  | 'Reusable Keepsakes'

export interface HamperProduct {
  id: string
  number: string
  name: string
  slug: string
  image: string
  galleryImage?: string
  price: number
  priceDisplay: string
  tier: string
  category: HamperCategory
  tagline: string
  description: string
  makerStory: string
  whyItMatters: string
  contents: string[]
  packaging: string
  ideal: string[]
  occasions: OccasionTag[]
  impactTags: ImpactTag[]
  recipients: string[]
  featured?: boolean
  badge?: string
  leadTime: string
  moqNote: string
}

export const WHATSAPP_NUMBER = '919790578153'
export const CONTACT_EMAIL = 'vinorohampers@gmail.com'
export const FOUNDER_NAME = 'Indumathi P.'
export const FOUNDER_ROLE = 'Founder & Elegance Alchemist'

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
    tier: 'Essential Gifting',
    category: 'gifting',
    tagline: 'Small gift. Big feeling.',
    description:
      'An intentional token of warmth pairing Tamil Nadu millet nourishment, plantable stationery, and calm candlelight.',
    makerStory:
      'Millet laddoos prepared by local women-led food collectives paired with hand-poured aromatic wax.',
    whyItMatters:
      'Replaces single-use plastic party favors with a plantable seed pen and reusable woven bamboo basket.',
    contents: [
      'Millet Laddoo',
      'Seed Pen',
      'Scented Candle',
      'Personalised Handwritten Card',
    ],
    packaging: 'Small Bamboo Basket · Net Covering · Ribbon · Personalised Name Card',
    ideal: ['Festive Tokens', 'Patient Gifts', 'Thank-you Gifts', 'Individual Gifting'],
    occasions: ['Festive & Diwali', 'Wedding & Return', 'Corporate & Teams'],
    impactTags: ['Traditional Millet Craft', 'Plantable & Zero-Waste', 'Women SHG Sourced'],
    recipients: ['Colleagues', 'Guests', 'Patients', 'Friends'],
    badge: 'Accessible Entry',
    leadTime: '4–5 working days',
    moqNote: 'Minimum 10 hampers for bulk pricing; individual requests welcome.',
  },
  {
    id: 'wellness-whisper',
    number: '02',
    name: 'The Wellness Whisper',
    slug: 'the-wellness-whisper',
    image: '/images/wellness-whisper.jpg',
    price: 799,
    priceDisplay: '₹799',
    tier: 'Mindful Care',
    category: 'gifting',
    tagline: 'Because wellbeing is the greatest gift.',
    description:
      'Daily clean nutrition and gentle botanical self-care curated for clinics, fitness communities, and mindful teams.',
    makerStory:
      'Neem wood combs carved by rural artisans combined with small-batch Nutri 70 protein blends.',
    whyItMatters:
      'Encourages plastic-free grooming and clean-label nourishment without refined additives.',
    contents: [
      'Nutri 70 Protein Mix',
      'Pearl Base Whitening Face Wash',
      'Beetroot Lip Balm',
      'Neem Comb',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket · Net Covering · Ribbon · Personalised Name Tag',
    ideal: ['Patient Gifting', 'Wellness Coaches', 'Gyms', 'Nutritionists', 'Self-care Gifting'],
    occasions: ['Self-Care & Wellness', 'Corporate & Teams'],
    impactTags: ['Artisan Botanicals', 'Zero-Plastic Packaging'],
    recipients: ['Fitness Enthusiasts', 'Patients', 'Wellness Clients', 'Friends'],
    leadTime: '4–5 working days',
    moqNote: 'Minimum 10 hampers for bulk customization; individual requests welcome.',
  },
  {
    id: 'sweet-soul',
    number: '03',
    name: 'The Sweet Soul',
    slug: 'the-sweet-soul',
    image: '/images/sweet-soul.jpg',
    price: 999,
    priceDisplay: '₹999',
    tier: 'Heritage Gourmet',
    category: 'gifting',
    tagline: "Tamil Nadu's sweetest stories — gifted.",
    description:
      'Wholesome traditional treats reimagined with dates chocolate, millet laddoos, pure forest honey, and Nutri 70.',
    makerStory:
      'Sourced from Tamil Nadu millet farmers and raw honey harvesters for authentic festive indulgence.',
    whyItMatters:
      'Celebrates heirloom grains and natural sweeteners while supporting small rural food makers.',
    contents: [
      'Millet Laddoo',
      'Dates Chocolate / Brownie',
      'Nutri 70 Protein Mix',
      'Pure Honey',
      'Personalised Handwritten Card',
    ],
    packaging: 'Basket · Net Covering · Ribbon · Personalised Name Tag',
    ideal: ['Festive Gifting', 'Wedding Return Gifts', 'Client Appreciation', 'Diwali Gifting'],
    occasions: ['Festive & Diwali', 'Wedding & Return', 'VIP & Appreciation'],
    impactTags: ['Traditional Millet Craft', 'Women SHG Sourced'],
    recipients: ['Families', 'Wedding Guests', 'Clients', 'Hosts'],
    badge: 'Festive Bestseller',
    featured: true,
    leadTime: '4–5 working days',
    moqNote: 'Minimum 10 hampers for bulk orders; 30+ eligible for Pan-India delivery.',
  },
  {
    id: 'desk-darling',
    number: '04',
    name: 'The Desk Darling',
    slug: 'the-desk-darling',
    image: '/images/desk-darling-wide.webp',
    price: 1499,
    priceDisplay: '₹1,499',
    tier: 'Workplace Edition',
    category: 'gifting',
    tagline: 'For the one who builds empires from their desk.',
    description:
      'An elevated sustainable desk suite crafted from natural bamboo and warm candlelight for onboarding and milestones.',
    makerStory:
      'Precision-finished bamboo desk accessories designed to carry custom company engraving or subtle branding.',
    whyItMatters:
      'Replaces disposable plastic corporate swag with heirloom bamboo utility used every single workday.',
    contents: [
      'Bamboo Diary',
      'Bamboo Pen',
      'Calendar Pen Stand',
      'Bamboo Key Chain',
      'Scented Candle',
      'Personalised Handwritten Card',
    ],
    packaging: 'Kraft Box · Jute Ribbon · Personalised Name Tag',
    ideal: ['Corporate Gifting', 'Employee Onboarding', 'Work Anniversaries', "Teachers' Day"],
    occasions: ['Corporate & Teams', 'VIP & Appreciation'],
    impactTags: ['Zero-Plastic Packaging', 'Reusable Keepsakes'],
    recipients: ['Employees', 'New Hires', 'Educators', 'Founders'],
    badge: 'Corporate Favorite',
    featured: true,
    leadTime: '4–5 working days',
    moqNote: 'Logo branding & custom sleeve included for 10+ hampers.',
  },
  {
    id: 'glow-ritual',
    number: '05',
    name: 'The Glow Ritual',
    slug: 'the-glow-ritual',
    image: '/images/glow-ritual.jpg',
    price: 1999,
    priceDisplay: '₹1,999',
    tier: 'Botanical Luxury',
    category: 'gifting',
    tagline: 'Her everyday ritual, beautifully elevated.',
    description:
      'Nine thoughtful botanical skincare, clay craft, and honey essentials designed for unhurried evening rituals.',
    makerStory:
      'Combines Ayurvedic Kumkumadi formulations with hand-thrown Tamil Nadu terracotta scrubbers and bamboo textiles.',
    whyItMatters:
      'Sustains traditional pottery and women-run botanical micro-enterprises with zero harsh synthetics.',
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
    packaging: 'Basket · Net Covering · Ribbon · Personalised Name Tag',
    ideal: ["Women's Day", 'Bridal Gifting', 'Women Entrepreneur Appreciation', 'Spa Clients'],
    occasions: ['Self-Care & Wellness', 'Wedding & Return', 'Corporate & Teams'],
    impactTags: ['Artisan Botanicals', 'Women SHG Sourced', 'Zero-Plastic Packaging'],
    recipients: ['Her', 'Bridesmaids', 'Women Leaders', 'Spa Clients'],
    leadTime: '4–5 working days',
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
    tier: 'Eco-Conscious Luxury',
    category: 'gifting',
    tagline: 'For the one who chooses to live intentionally.',
    description:
      'A complete low-waste lifestyle hamper featuring bamboo hydration, plantable stationery, raw honey, and artisan clay craft.',
    makerStory:
      'Every paper element is embedded with native seeds while the insulated bamboo flask replaces thousands of single-use cups.',
    whyItMatters:
      'Demonstrates tangible ESG values for hospitality VIPs, sustainability summits, and conscious enterprises.',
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
    packaging: 'Basket · Jute Ribbon · Personalised Name Tag',
    ideal: ['Corporate Gifting', 'Event Return Gifts', 'Hotel VIP Gifting', 'Eco-conscious Clients'],
    occasions: ['Corporate & Teams', 'VIP & Appreciation', 'Self-Care & Wellness'],
    impactTags: ['Plantable & Zero-Waste', 'Reusable Keepsakes', 'Zero-Plastic Packaging'],
    recipients: ['Eco-Conscious Leaders', 'Hotel VIPs', 'Event Speakers', 'Clients'],
    badge: 'ESG Choice',
    featured: true,
    leadTime: '4–5 working days',
    moqNote: 'Laser-engraved bamboo bottle personalization available on 10+ orders.',
  },
  {
    id: 'royal-tamil',
    number: '07',
    name: 'The Royal Tamil',
    slug: 'the-royal-tamil',
    image: '/images/royal-tamil.jpg',
    price: 2999,
    priceDisplay: '₹2,999',
    tier: 'Premium Series',
    category: 'gifting',
    tagline: "Tamil Nadu's soul — curated for the ones who matter most.",
    description:
      'Our cultural flagship uniting heritage gourmet delights, roasted cashews, raw honey, bamboo hydration, and hand-crafted terracotta.',
    makerStory:
      'Curated to represent the hospitality of Tamil Nadu for visiting dignitaries, NRI families, and executive leadership.',
    whyItMatters:
      'Brings regional craft, heirloom grains, and eco-craftsmanship onto a single prestigious gifting stage.',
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
    packaging: 'Basket · Jute Ribbon · Personalised Name Tag',
    ideal: ['Conference Delegates', 'VIP Clients', 'Premium Corporate Gifting', 'NRI Gifting'],
    occasions: ['VIP & Appreciation', 'Corporate & Teams', 'Festive & Diwali'],
    impactTags: ['Traditional Millet Craft', 'Reusable Keepsakes', 'Women SHG Sourced'],
    recipients: ['Executives', 'Conference Delegates', 'NRI Guests', 'Key Accounts'],
    badge: 'Heritage Flagship',
    featured: true,
    leadTime: '4–5 working days',
    moqNote: 'Pan-India delivery unlocked for 30+ hampers; custom wax seal / card available.',
  },
  {
    id: 'vinoro-signature',
    number: '08',
    name: 'The Vinoro Signature',
    slug: 'the-vinoro-signature',
    image: '/images/vinoro-signature.jpg',
    price: 3999,
    priceDisplay: '₹3,999',
    tier: 'Elite Luxury',
    category: 'gifting',
    tagline: 'When ordinary is simply not an option.',
    description:
      'Seventeen signature indulgences spanning reserve dry fruits, botanical skincare, cork stationery, bamboo drinkware, and artisan keepsakes.',
    makerStory:
      'Our grandest presentation box, hand-assembled by our Chennai studio for moments where only the extraordinary fits.',
    whyItMatters:
      'Combines multiple Tamil Nadu women-led craft verticals into a single zero-compromise luxury unboxing experience.',
    contents: [
      'Premium Cashews',
      'Premium Almonds',
      'Premium Pistachios',
      'Raisins',
      'Millet Laddoo',
      'Nutri 70 Protein Mix',
      'Kumkumadi Cream',
      'Face Mist (Ready to Go Kit)',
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
    packaging: 'Premium Basket · Jute Ribbon · Personalised Name Tag',
    ideal: ['Bespoke VIP Gifting', 'Top Client Appreciation', 'Luxury Corporate Gifting', 'Wedding VIP Gifts'],
    occasions: ['VIP & Appreciation', 'Wedding & Return', 'Corporate & Teams', 'Festive & Diwali'],
    impactTags: ['Women SHG Sourced', 'Artisan Botanicals', 'Reusable Keepsakes'],
    recipients: ['Board Members', 'Wedding VIPs', 'Top Clients', 'Founders'],
    badge: 'Grand Signature',
    featured: true,
    leadTime: '4–5 working days',
    moqNote: 'Includes white-glove ribbon, custom name tag, and Pan-India bulk logistics for 30+.',
  },
  {
    id: 'nourish-box',
    number: '09',
    name: 'The Nourish Box',
    slug: 'the-nourish-box',
    image: '/images/nourish-box-wide.webp',
    price: 2199,
    priceDisplay: '₹2,199',
    tier: 'The Mama Collection',
    category: 'mama',
    tagline: 'For the mother who gives everything — this is for her.',
    description:
      'Thoughtful postpartum nourishment and comfort essentials crafted specifically for a new mother’s rest, dignity, and recovery.',
    makerStory:
      'Designed with mothers in Chennai around traditional postpartum wisdom — protein-dense millet laddoos, pure honey, and a breathable 3-in-1 nursing cover.',
    whyItMatters:
      'Everyone gifts the baby; Vinoro reminds the new mother that her comfort and healing matter too.',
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
    packaging: 'Basket · Net Covering · Ribbon · Personalised Name Tag',
    ideal: ['Baby Shower', 'New Mother Gifting', "Women's Wellness"],
    occasions: ['New Mother & Baby', 'Self-Care & Wellness'],
    impactTags: ['Traditional Millet Craft', 'Women SHG Sourced'],
    recipients: ['New Mothers', 'Expecting Moms', 'Sisters & Friends'],
    badge: 'Mama Essential',
    leadTime: '4–5 working days',
    moqNote: 'Available for individual hospital/home delivery in Chennai & bulk baby shower favors.',
  },
  {
    id: 'moms-edition',
    number: '10',
    name: "Mom's Edition",
    slug: 'moms-edition',
    image: '/images/moms-edition.jpg',
    price: 3999,
    priceDisplay: '₹3,999',
    tier: 'The Mama Collection · Signature',
    category: 'mama',
    tagline: 'The most complete gift a new mother could ever receive.',
    description:
      'Fifteen restorative items uniting postpartum nutrition, reserve dry fruits, nursing comfort, calm ritual care, and a memory cork journal.',
    makerStory:
      'Created so her first weeks of motherhood feel held — combining energy-rich nuts, gentle massage care, and a journal for fleeting memories.',
    whyItMatters:
      'Honors motherhood with zero-plastic keepsakes and nutrient-dense traditional foods.',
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
    impactTags: ['Women SHG Sourced', 'Traditional Millet Craft', 'Plantable & Zero-Waste'],
    recipients: ['New Mothers', 'Expecting Moms', 'Family Milestones'],
    badge: 'Complete Care',
    featured: true,
    leadTime: '4–5 working days',
    moqNote: 'Includes handwritten personal tribute card and Chennai doorstep delivery.',
  },
  {
    id: 'gentlemans-wellness-kit',
    number: '11',
    name: "The Gentleman's Wellness Kit",
    slug: 'the-gentlemans-wellness-kit',
    image: '/images/gentlemans-wellness.jpg',
    price: 1999,
    priceDisplay: '₹1,999',
    tier: 'Curated Wellness Pouch',
    category: 'wellness',
    tagline: 'Crafted for the man who takes care of himself.',
    description:
      'A sleek zippered cotton canvas travel kit packed with zero-plastic bamboo grooming tools, aloe vitamin-E cleanser, and terracotta care.',
    makerStory:
      'Thoughtfully eliminates plastic razors, combs, and travel accessories in favor of smooth natural bamboo and heavy cotton canvas.',
    whyItMatters:
      'A sustainable grooming upgrade for modern workspaces, groomsmen, and Father’s Day celebrations.',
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
    packaging: 'Cotton Canvas Pouch with Zipper · Personalised Name Tag',
    ideal: ["Men's Gifting", "Father's Day", 'Corporate Male Employee Gifting', 'Birthdays', 'Groomsmen Gifts'],
    occasions: ['Self-Care & Wellness', 'Corporate & Teams', 'Wedding & Return'],
    impactTags: ['Zero-Plastic Packaging', 'Reusable Keepsakes'],
    recipients: ['Him', 'Groomsmen', 'Fathers', 'Male Team Members'],
    badge: 'Zero-Plastic Kit',
    leadTime: '4–5 working days',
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
    tier: 'Curated Wellness Pouch',
    category: 'wellness',
    tagline: 'Everything she needs, beautifully packaged.',
    description:
      'Radiant Kumkumadi skincare, beetroot lip care, and gentle bamboo self-care essentials tucked into a reusable cotton canvas travel pouch.',
    makerStory:
      'Designed to travel effortlessly from morning routines to weekend retreats without single-use plastic.',
    whyItMatters:
      'Empowers women-led craft makers while elevating everyday self-care into an intentional ritual.',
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
    packaging: 'Cotton Canvas Pouch with Zipper · Personalised Name Tag',
    ideal: ["Women's Day", 'Bridesmaid Gifts', 'Self-care Gifting', 'Corporate Women Employee Gifting', 'Birthdays'],
    occasions: ['Self-Care & Wellness', 'Wedding & Return', 'Corporate & Teams'],
    impactTags: ['Artisan Botanicals', 'Zero-Plastic Packaging', 'Reusable Keepsakes'],
    recipients: ['Her', 'Bridesmaids', 'Women Employees', 'Friends'],
    badge: 'Travel-Ready Ritual',
    leadTime: '4–5 working days',
    moqNote: 'Available for individual orders & custom corporate Women’s Day gifting.',
  },
]

export interface CustomBuilderPackaging {
  id: string
  name: string
  price: number
  description: string
  badge: string
}

export interface CustomBuilderItem {
  id: string
  name: string
  category: 'Gourmet & Nutrition' | 'Botanical Skincare' | 'Eco & Bamboo Utility' | 'Stationery & Ritual'
  price: number
  impactNote: string
}

export const CUSTOM_PACKAGING_OPTIONS: CustomBuilderPackaging[] = [
  {
    id: 'bamboo-basket',
    name: 'Artisan Bamboo Basket + Jute Ribbon',
    price: 249,
    description: 'Hand-woven bamboo basket with net covering, jute ribbon & personalised name tag.',
    badge: 'Most Popular',
  },
  {
    id: 'kraft-box',
    name: 'Signature Kraft Gift Box + Wax Seal',
    price: 199,
    description: 'Rigid eco-kraft presentation box ideal for shipping, desks & corporate branding.',
    badge: 'Travel Safe',
  },
  {
    id: 'canvas-pouch',
    name: 'Heavy Cotton Canvas Zip Pouch',
    price: 229,
    description: 'Reusable minimalist travel pouch with custom woven name tag.',
    badge: 'Zero Waste',
  },
  {
    id: 'vip-hamper-chest',
    name: 'Reserve Woven Heritage Basket',
    price: 399,
    description: 'Deep luxury woven basket crafted for 10+ items & executive celebrations.',
    badge: 'VIP Tier',
  },
]

export const CUSTOM_BUILDER_ITEMS: CustomBuilderItem[] = [
  { id: 'millet-laddoo', name: 'Millet Laddoo Pack', category: 'Gourmet & Nutrition', price: 180, impactNote: 'Women SHG kitchen' },
  { id: 'nutri-70', name: 'Nutri 70 Protein Mix', category: 'Gourmet & Nutrition', price: 240, impactNote: 'Clean nutrition' },
  { id: 'pure-honey', name: 'Pure Forest Honey Jar', category: 'Gourmet & Nutrition', price: 290, impactNote: 'Raw & unfiltered' },
  { id: 'dates-chocolate', name: 'Dates Chocolate / Brownie', category: 'Gourmet & Nutrition', price: 220, impactNote: 'Refined-sugar free' },
  { id: 'premium-cashews', name: 'Roasted Premium Cashews', category: 'Gourmet & Nutrition', price: 320, impactNote: 'Tamil Nadu farms' },
  { id: 'dry-fruit-trio', name: 'Almonds, Pistachios & Raisins', category: 'Gourmet & Nutrition', price: 450, impactNote: 'Reserve grade' },

  { id: 'kumkumadi-cream', name: 'Kumkumadi Radiance Cream', category: 'Botanical Skincare', price: 350, impactNote: 'Ayurvedic botanical' },
  { id: 'pearl-face-wash', name: 'Pearl Base Whitening Face Wash', category: 'Botanical Skincare', price: 220, impactNote: 'Small-batch herbal' },
  { id: 'face-mist', name: 'Botanical Face Mist', category: 'Botanical Skincare', price: 210, impactNote: 'Alcohol-free hydrosol' },
  { id: 'beetroot-balm', name: 'Beetroot Lip Balm', category: 'Botanical Skincare', price: 140, impactNote: 'Natural tint' },
  { id: 'aloe-gel', name: 'Aloe & Vitamin E Shower Gel', category: 'Botanical Skincare', price: 240, impactNote: 'Soothing botanical' },
  { id: 'nursing-cover', name: '3-in-1 Breathable Nursing Cover', category: 'Botanical Skincare', price: 650, impactNote: 'New mother comfort' },

  { id: 'bamboo-flask', name: 'Bamboo Water Bottle / Coffee Mug', category: 'Eco & Bamboo Utility', price: 540, impactNote: 'Engraving ready' },
  { id: 'bamboo-towel', name: 'Soft Bamboo Hand Towel', category: 'Eco & Bamboo Utility', price: 190, impactNote: 'Antibacterial weave' },
  { id: 'terracotta-scrubber', name: 'Terracotta Foot Scrubber', category: 'Eco & Bamboo Utility', price: 120, impactNote: 'Local potter craft' },
  { id: 'bamboo-grooming', name: 'Bamboo Comb & Toothbrush Duo', category: 'Eco & Bamboo Utility', price: 170, impactNote: 'Zero plastic' },
  { id: 'bamboo-razor', name: 'Bamboo Handle Razor', category: 'Eco & Bamboo Utility', price: 210, impactNote: 'Sustainable shave' },

  { id: 'scented-candle', name: 'Hand-Poured Lavender Candle', category: 'Stationery & Ritual', price: 210, impactNote: 'Clean-burn wax' },
  { id: 'bamboo-diary', name: 'Bamboo Cover Diary + Pen', category: 'Stationery & Ritual', price: 340, impactNote: 'Logo engravable' },
  { id: 'cork-diary', name: 'Artisan Cork Diary', category: 'Stationery & Ritual', price: 360, impactNote: 'Vegan & durable' },
  { id: 'plantable-planner', name: 'Plantable Seed Planner + Seed Pen', category: 'Stationery & Ritual', price: 280, impactNote: 'Grows wildflowers' },
  { id: 'calendar-stand', name: 'Wooden Perpetual Calendar Stand', category: 'Stationery & Ritual', price: 390, impactNote: 'Heirloom desk piece' },
]

export const IMPACT_PILLARS = [
  {
    metric: '100%',
    label: 'Eco-Conscious Packaging',
    detail: 'Woven bamboo baskets, kraft boxes, cotton canvas, and jute ribbons — crafted to be reused long after unboxing.',
  },
  {
    metric: 'Women-Led',
    label: 'SHG & Artisan Sourced',
    detail: 'Partnering directly with Tamil Nadu women self-help groups, potters, millet kitchens, and botanical makers.',
  },
  {
    metric: '24 Hours',
    label: 'Dedicated Quote SLA',
    detail: 'Every corporate, wedding, or bespoke inquiry receives tailored curation options and pricing within 24 hours.',
  },
  {
    metric: '4–5 Days',
    label: 'On-Time Dispatch',
    detail: 'All-Chennai local doorstep delivery, plus Pan-India insured logistics for bulk orders of 30+ hampers.',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'What is the Minimum Order Quantity (MOQ) for Vinoro hampers?',
    a: 'Bulk customization, volume pricing, and custom logo branding start at just 10 hampers per order. Individual gifting for single hampers is also available on request — add your selection to the Quote Bag or message us directly.',
  },
  {
    q: 'Where do you deliver and what are your shipping timelines?',
    a: 'We deliver across all areas of Chennai for both individual and bulk orders. For bulk orders of 30 hampers and above, we provide insured Pan-India delivery. Confirmed orders are curated, personalized, and dispatched within 4–5 working days.',
  },
  {
    q: 'Can we add our company logo or swap items inside a curated hamper?',
    a: 'Yes! Every hamper can be tailored around your budget, recipient profile, and brand guidelines. For 10+ hampers we offer custom ribbon colors, branded name tags/sleeves, laser engraving on bamboo items, and handwritten or custom-printed cards.',
  },
  {
    q: 'What is the shelf life of the gourmet items like Millet Laddoo and Nutri 70?',
    a: 'All food items are freshly prepared in small batches prior to dispatch. Millet Laddoos and Dates Chocolates stay fresh for 3–4 weeks in cool, dry storage, while Pure Honey and Nutri 70 Protein Mix carry extended natural shelf lives.',
  },
]
