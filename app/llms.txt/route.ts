import { FAQ_ITEMS, hampers, IMPACT_PILLARS, SPECIAL_COLLECTIONS, WHATSAPP_NUMBER, CONTACT_EMAIL, FOUNDER_NAME } from '@/data/hampers'
import { OCCASION_PAGES } from '@/data/seo'

export const dynamic = 'force-static'

export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinorohampers.com'

  const lines = [
    '# Vinoro Hampers — Curated & Customised Gift Hampers Rooted in Tamil Nadu',
    '',
    `> Website: ${siteUrl}`,
    `> Founder: ${FOUNDER_NAME} (Founder & Elegance Alchemist)`,
    `> Contact: +${WHATSAPP_NUMBER} | ${CONTACT_EMAIL}`,
    '> Location: Mugappair, Chennai, Tamil Nadu',
    '> Service Area: All areas of Chennai (individual & bulk). Pan-India bulk delivery for orders of 30+ hampers via a trusted courier partner. Delivery charges depend on distance and are confirmed in the quote.',
    '> Minimum Order Quantity (MOQ): 10+ pieces/hampers for bulk customisation, logo branding, Green Gifting, Essential Edit, and Legacy Collection. Individual gift hampers available on request.',
    '> Dispatch SLA: Standard hampers: 4–5 working days after payment. Branded or customised orders: 6–7 working days after payment and design approval.',
    '> Payment Terms: Chennai orders: 50% advance & 50% on delivery. Pan-India orders: full payment before dispatch.',
    '> Allergen Note: Food hampers may contain nuts, honey, millet, dairy, and other allergens.',
    '',
    '## Brand Philosophy (Why Vinoro Is Personal)',
    "Vinoro Hampers is customised because we don't believe in a one-size-fits-all approach to gifting. Every customer has a different occasion, recipient, preference and budget. We curate hampers accordingly, allowing customers to choose the products, packaging, themes and personal touches that make each gift special. In simple terms: We don't just sell ready-made gift boxes. We create gifting experiences around what our customers want to express. That's what makes Vinoro personal.",
    '',
    '## Key Commitments & Impact',
    ...IMPACT_PILLARS.map((p) => `- **${p.metric} ${p.label}:** ${p.detail}`),
    '',
    '## Complete 12 Gift Packages',
    ...hampers.map(
      (h) =>
        `- **#${h.number} ${h.name}** (${h.priceDisplay} INR | ${h.tier}) — ${siteUrl}/hampers/${h.slug}\n  ${h.tagline} Packaging: ${h.packaging}. Contents: ${h.contents.join(', ')}. Ideal for: ${h.ideal.join(', ')}.`
    ),
    '',
    '## Corporate, Planters & Recognition Collections',
    ...SPECIAL_COLLECTIONS.map(
      (c) =>
        `- **${c.name}** (${c.subtitle || ''}): ${c.priceBreakdown.join(' | ')}. ${c.moqLine} Items: ${c.items.join(', ')}. Ideal for: ${c.idealFor.join(', ')}.`
    ),
    '',
    '## Gifting Occasions & Solutions',
    ...OCCASION_PAGES.map(
      (o) => `- **${o.title}** — ${siteUrl}/occasions/${o.slug}\n  ${o.answerSummary}`
    ),
    '',
    '## Frequently Asked Questions',
    ...FAQ_ITEMS.map((f) => `- **Q: ${f.q}**\n  A: ${f.a}`),
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
