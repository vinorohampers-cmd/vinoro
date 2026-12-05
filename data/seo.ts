import { hampers, type HamperProduct } from './hampers'

export interface OccasionLandingPage {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  headline: string
  answerSummary: string
  highlights: string[]
  hamperIds: string[]
  faqs: { q: string; a: string }[]
  keywords: string[]
}

export const OCCASION_PAGES: OccasionLandingPage[] = [
  {
    slug: 'corporate-gifting-chennai',
    title: 'Corporate Gifting in Chennai & Pan-India',
    metaTitle: 'Corporate Gift Hampers in Chennai & Bulk Pan-India | Vinoro Hampers',
    metaDescription:
      'Custom corporate gift hampers in Chennai starting at ₹599. Eco-friendly bamboo, gourmet Tamil Nadu treats, 10+ logo branding, and 30+ Pan-India bulk delivery.',
    eyebrow: 'Corporate & Enterprise Gifting',
    headline: 'Purposeful corporate gifting crafted in Tamil Nadu.',
    answerSummary:
      'Vinoro Hampers curates bespoke corporate gift hampers in Chennai from ₹599 to ₹3,999, featuring zero-plastic bamboo utility, small-batch millet snacks, and women-SHG sourced crafts. Bulk custom logo branding begins at 10 hampers, and Pan-India bulk delivery is available for 30+ hampers (standard dispatch: 4–5 working days; branded orders: 6–7 working days).',
    highlights: [
      'MOQ 10 hampers for custom company logo sleeves, ribbon matching & custom inserts',
      'Pan-India bulk delivery for 30+ hampers; all-Chennai doorstep delivery (charges confirmed in quote)',
      'Chennai: 50% advance & 50% on delivery · Pan-India: full payment before dispatch',
    ],
    hamperIds: ['desk-darling', 'nature-lover', 'royal-tamil', 'vinoro-signature', 'sweet-soul'],
    faqs: [
      {
        q: 'What is the minimum order quantity for branded corporate hampers in Chennai?',
        a: 'Custom company logo branding, volume pricing, and product swaps start at 10 hampers per order. Orders of 30 hampers and above also unlock Pan-India bulk delivery.',
      },
      {
        q: 'How fast can Vinoro dispatch bulk corporate gift orders?',
        a: 'Standard hampers dispatch within 4–5 working days after payment. Branded or customised orders dispatch within 6–7 working days after payment and design approval.',
      },
    ],
    keywords: [
      'corporate gifting chennai',
      'corporate gift hampers chennai',
      'bulk corporate gifts tamil nadu',
      'custom branded gift boxes india',
      'eco friendly corporate gifts chennai',
      'gst invoice corporate hampers',
      'client appreciation hampers chennai',
      'sustainable corporate gifting india',
    ],
  },
  {
    slug: 'employee-onboarding-gifts',
    title: 'Employee Onboarding & Welcome Kits',
    metaTitle: 'Sustainable Employee Onboarding Gift Boxes & Welcome Kits | Vinoro Hampers',
    metaDescription:
      'Eco-friendly employee onboarding welcome kits with bamboo diaries, pens, perpetual calendar stands, flasks, and plantable stationery. Custom HR logo branding from 10+ units.',
    eyebrow: 'HR & People Ops Gifting',
    headline: 'Welcome kits employees keep on their desk for years.',
    answerSummary:
      'For HR teams and founders, Vinoro replaces disposable corporate swag with useful, zero-plastic bamboo desk accessories, insulated bamboo bottles, plantable planners, and clean millet snacks. Popular tiers include The Desk Darling (₹1,499) and The Nature Lover (₹2,499).',
    highlights: [
      'Bamboo diaries, pens, perpetual calendar stands, cork notebooks & plantable seed stationery',
      'Suitable for new hire welcome kits, work anniversaries, and Teachers’ Day',
      'Multi-address Pan-India dispatch available for remote teams (30+ hampers)',
    ],
    hamperIds: ['desk-darling', 'nature-lover', 'gentlemans-wellness-kit', 'her-wellness-kit'],
    faqs: [
      {
        q: 'Can we ship onboarding kits directly to remote employees across India?',
        a: 'Yes. For bulk orders of 30 hampers and above, we coordinate Pan-India bulk delivery across cities including Bengaluru, Hyderabad, Mumbai, and Delhi NCR through a trusted courier partner.',
      },
      {
        q: 'Can we engrave our company logo on the bamboo diary or bottle?',
        a: 'Yes, orders of 10+ hampers qualify for custom logo branding, personalized welcome cards, and item adjustments.',
      },
    ],
    keywords: [
      'employee onboarding gifts india',
      'new hire welcome kit chennai',
      'eco friendly joining kit',
      'bamboo corporate desk set',
      'work anniversary hampers',
      'remote employee welcome box',
    ],
  },
  {
    slug: 'diwali-festive-hampers',
    title: 'Diwali & Festive Gift Hampers',
    metaTitle: 'Artisanal Diwali & Festive Gift Hampers Tamil Nadu | Vinoro Hampers',
    metaDescription:
      'Celebrate Diwali, Pongal, and festive milestones with Millet Laddoo, Dates Chocolate, Pure Forest Honey, Roasted Cashews, and hand-woven bamboo baskets from ₹599.',
    eyebrow: 'Festive & Seasonal Gifting',
    headline: 'Tamil Nadu festive warmth, packed without plastic.',
    answerSummary:
      'Vinoro festive hampers celebrate heirloom Tamil Nadu flavors — fresh-batch millet laddoos, dates brownies, unfiltered honey, and roasted cashews — presented in woven bamboo baskets with scented candles and personalised cards starting at ₹599.',
    highlights: [
      'Fresh-batch small-kitchen sweets with zero artificial preservatives',
      'Options spanning ₹599 festive tokens up to ₹3,999 VIP Diwali chests',
      'Ideal for corporate Diwali gifting, family visits, and housing communities',
    ],
    hamperIds: ['little-joy-box', 'sweet-soul', 'royal-tamil', 'vinoro-signature'],
    faqs: [
      {
        q: 'Are there allergen and storage details for food items in Diwali hampers?',
        a: 'Yes. Food hampers may contain nuts, honey, millet, dairy, and other allergens — please inform us of any allergies before ordering. Storage and best-before details are shared with every order.',
      },
    ],
    keywords: [
      'diwali gift hampers chennai',
      'healthy diwali hampers millet laddoo',
      'festive corporate gift boxes tamil nadu',
      'pongal gift hampers',
      'sugar free dates chocolate hamper',
    ],
  },
  {
    slug: 'new-mother-postpartum-gifts',
    title: 'New Mother & Baby Shower Gift Hampers',
    metaTitle: 'New Mother & Postpartum Gift Boxes in India | Vinoro Mama Collection',
    metaDescription:
      'Everyone gifts the baby — Vinoro gifts the mother. Thoughtful postpartum gift hampers with 3-in-1 nursing cover, Nutri 70, Millet Laddoo, Pure Honey, and relaxation rituals.',
    eyebrow: 'The Mama Collection',
    headline: 'Everyone gifts the baby. Vinoro gifts the mother.',
    answerSummary:
      'Vinoro’s Mama Collection — The Nourish Box (₹2,199) and Mom’s Edition (₹3,999) — focuses exclusively on a new mother’s nourishment, comfort, and postpartum recovery with breathable 3-in-1 nursing covers, protein-rich Nutri 70, millet laddoos, pure honey, dry fruits, and restorative care.',
    highlights: [
      'Designed around traditional Tamil postpartum nutrition and practical nursing comfort',
      'Available for individual doorstep delivery across Chennai hospitals & homes',
      'Also available in bulk for baby shower return gifts and maternity hospital partnerships',
    ],
    hamperIds: ['nourish-box', 'moms-edition', 'glow-ritual', 'her-wellness-kit'],
    faqs: [
      {
        q: 'What is included in The Nourish Box vs Mom’s Edition?',
        a: 'The Nourish Box (₹2,199) includes 8 essentials led by the 3-in-1 Nursing Cover, Nutri 70, Pure Honey, Millet Laddoo, Bamboo Towel, Candle, Terracotta Scrubber, and Card. Mom’s Edition (₹3,999) expands to 15 items adding Cashews, Almonds, Pistachios, Raisins, Cork Diary, Seed Pen, and Massage Comb.',
      },
    ],
    keywords: [
      'new mother gift box india',
      'postpartum gift hamper chennai',
      'baby shower gift for mom to be',
      'maternity wellness hamper',
      '3 in 1 nursing cover gift set',
      'postpartum millet laddoo nutri 70',
    ],
  },
  {
    slug: 'wedding-return-gifts-tamil-nadu',
    title: 'Wedding Return Gifts & Bridal Hampers',
    metaTitle: 'Luxury Wedding Return Gifts & Bridesmaid Hampers Chennai | Vinoro',
    metaDescription:
      'Memorable eco-friendly wedding return gifts, bridesmaid & groomsmen kits, and VIP wedding welcome baskets crafted in Tamil Nadu. Custom monogram tags for 10+ orders.',
    eyebrow: 'Weddings & Celebrations',
    headline: 'Return gifts guests genuinely treasure and reuse.',
    answerSummary:
      'Move beyond generic plastic favors with handcrafted Tamil Nadu wedding hampers — from ₹599 Little Joy tokens and ₹999 Sweet Soul baskets to ₹1,999 Bridesmaid & Groomsmen cotton canvas wellness pouches and ₹3,999 VIP guest chests.',
    highlights: [
      'Custom couple monograms, wedding date cards, and coordinated silk/jute ribbons',
      'Dedicated Her Wellness & Gentleman’s Wellness Kits for bridesmaids and groomsmen',
      'Volume pricing and coordinated hotel/mandapam delivery across Chennai & Pan-India (30+)',
    ],
    hamperIds: ['little-joy-box', 'sweet-soul', 'glow-ritual', 'gentlemans-wellness-kit', 'her-wellness-kit', 'vinoro-signature'],
    faqs: [
      {
        q: 'Can you match the hamper ribbon and name card to our wedding invitation theme?',
        a: 'Yes. For orders of 10 hampers and above, we customise ribbon colors, couple monogram name tags, and personalised thank-you cards.',
      },
    ],
    keywords: [
      'wedding return gifts chennai',
      'eco friendly thamboolam gifts tamil nadu',
      'bridesmaid gift hampers india',
      'groomsmen grooming kit',
      'vip wedding welcome basket',
    ],
  },
  {
    slug: 'eco-friendly-sustainable-hampers',
    title: 'Eco-Friendly & Zero-Plastic Gift Hampers',
    metaTitle: 'Zero-Plastic Eco-Friendly Gift Hampers India | Vinoro Hampers',
    metaDescription:
      '100% eco-conscious sustainable gift hampers featuring plantable seed paper planners, seed pens, bamboo flasks, terracotta craft, and women-SHG sourced goods.',
    eyebrow: 'ESG & Zero-Waste Gifting',
    headline: 'Gifting that honours both the recipient and the earth.',
    answerSummary:
      'Every Vinoro hamper prioritizes reusable natural materials — woven bamboo baskets, kraft boxes, cotton canvas pouches, plantable seed stationery, and artisan terracotta — supporting Tamil Nadu women self-help groups while eliminating single-use plastic.',
    highlights: [
      'Plantable seed planners & seed pens that grow herbs and wildflowers after use',
      'Plastic-free bamboo razors, neem combs, bamboo toothbrushes & insulated flasks',
      'Supports rural potters, farmers, and women-led SHG food collectives',
    ],
    hamperIds: ['nature-lover', 'desk-darling', 'little-joy-box', 'gentlemans-wellness-kit', 'her-wellness-kit'],
    faqs: [
      {
        q: 'Are Vinoro gift hampers plastic-free in packaging?',
        a: 'Yes, our hampers use hand-woven bamboo baskets, kraft gift boxes, cotton canvas zippered pouches, jute ribbons, and reusable glass/tin containers.',
      },
    ],
    keywords: [
      'eco friendly gift hampers india',
      'zero waste corporate gifts',
      'plantable seed planner gift box',
      'sustainable bamboo gift hamper',
      'women shg handmade gifts tamil nadu',
    ],
  },
  {
    slug: 'vip-executive-client-gifts',
    title: 'VIP, Executive & NRI Appreciation Hampers',
    metaTitle: 'Luxury VIP Client & NRI Gift Hampers Tamil Nadu | Vinoro Hampers',
    metaDescription:
      'Flagship luxury hampers showcasing Tamil Nadu heritage — The Royal Tamil (₹2,999) and The Vinoro Signature (₹3,999) with dry fruits, Kumkumadi skincare, bamboo flasks & cork diaries.',
    eyebrow: 'Flagship Luxury Series',
    headline: 'When ordinary gifting is simply not an option.',
    answerSummary:
      'Designed for board members, conference speakers, hotel VIPs, and NRI guests, The Royal Tamil (₹2,999) and The Vinoro Signature (₹3,999) unite reserve cashews, almonds, pistachios, pure honey, Ayurvedic Kumkumadi skincare, bamboo hydration, and cork journals.',
    highlights: [
      'Up to 17 hand-selected luxury items per chest',
      'Authentic Tamil Nadu cultural storytelling for international & NRI visitors',
      'White-glove bespoke card calligraphy & executive customization',
    ],
    hamperIds: ['royal-tamil', 'vinoro-signature', 'nature-lover'],
    faqs: [
      {
        q: 'Which hamper is best for NRI visitors or international conference delegates?',
        a: 'The Royal Tamil (₹2,999) and The Vinoro Signature (₹3,999) are specifically curated to represent Tamil Nadu’s culinary, botanical, and craft heritage.',
      },
    ],
    keywords: [
      'luxury gift hampers chennai',
      'nri gifts from tamil nadu',
      'vip conference delegate hampers',
      'executive appreciation gift box india',
      'premium dry fruit honey hamper',
    ],
  },
  {
    slug: 'self-care-wellness-kits',
    title: "Self-Care, Women's & Men's Wellness Kits",
    metaTitle: "Botanical Self-Care, Women's Day & Men's Grooming Hampers | Vinoro",
    metaDescription:
      "Curated skincare & wellness hampers featuring Kumkumadi cream, Pearl face wash, Beetroot lip balm, Aloe shower gel, and bamboo grooming kits in travel pouches.",
    eyebrow: 'Personal & Team Wellness',
    headline: 'Unhurried daily rituals, beautifully packed.',
    answerSummary:
      'From The Wellness Whisper (₹799) and The Glow Ritual (₹1,999) to our reusable cotton canvas Gentleman’s Wellness Kit (₹1,999) and Her Wellness Kit (₹1,999), Vinoro makes everyday botanical skincare and zero-plastic grooming effortless.',
    highlights: [
      'Ayurvedic Kumkumadi cream, pearl face wash, botanical mist & beetroot lip balm',
      'Zero-plastic bamboo grooming kits ideal for Women’s Day, Father’s Day & birthdays',
      'Recommended for clinics, wellness coaches, spas, gyms, and employee care drives',
    ],
    hamperIds: ['wellness-whisper', 'glow-ritual', 'gentlemans-wellness-kit', 'her-wellness-kit'],
    faqs: [
      {
        q: 'Do you offer separate curated kits for men and women in corporate orders?',
        a: 'Yes! Many corporate teams pair The Gentleman’s Wellness Kit (₹1,999) and The Her Wellness Kit (₹1,999) at the exact same price point for uniform-budget team gifting.',
      },
    ],
    keywords: [
      'womens day corporate gifts chennai',
      'mens grooming gift kit bamboo',
      'kumkumadi skincare hamper',
      'wellness gift box india',
      'patient recovery gift hamper',
    ],
  },
]

export function getHampersForOccasion(page: OccasionLandingPage): HamperProduct[] {
  return page.hamperIds
    .map((id) => hampers.find((h) => h.id === id))
    .filter((h): h is HamperProduct => Boolean(h))
}

/**
 * Programmatically builds a clean, non-spammy set of domain keywords from
 * Vinoro's actual products, occasions, locations, and craft attributes.
 */
export function buildPageKeywords(extra: string[] = []): string[] {
  const base = [
    'Vinoro Hampers',
    'custom gift hampers Chennai',
    'Tamil Nadu artisan hampers',
    'purpose driven gifting India',
    'corporate gifting Chennai',
    'Pan India bulk hampers',
    'women SHG sourced gifts',
    'eco friendly gift boxes',
    'personalised gift hampers',
    'Chennai gift delivery',
  ]
  return Array.from(new Set([...base, ...extra]))
}
