import { FAQ_ITEMS, hampers } from '@/data/hampers'
import { VinoroStorefront } from '@/components/vinoro/VinoroStorefront'

export default function Page() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinorohampers.com'

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  const catalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Vinoro Hampers Curated Collection',
    itemListElement: hampers.map((h) => ({
      '@type': 'Offer',
      url: `${siteUrl}/hampers/${h.slug}`,
      priceCurrency: 'INR',
      price: h.price,
      itemOffered: {
        '@type': 'Product',
        name: h.name,
        description: `${h.tagline} Contents: ${h.contents.join(', ')}. Packaging: ${h.packaging}.`,
        image: `${siteUrl}${h.image}`,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, catalogSchema]) }}
      />
      <VinoroStorefront />
    </>
  )
}
