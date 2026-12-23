import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hampers } from '@/data/hampers'
import { buildPageKeywords } from '@/data/seo'
import { HamperDetailClient } from '@/components/vinoro/HamperDetailClient'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return hampers.map((h) => ({ slug: h.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const hamper = hampers.find((h) => h.slug === slug)
  if (!hamper) return {}

  return {
    title: `${hamper.name} (${hamper.priceDisplay}) | ${hamper.tier}`,
    description: `${hamper.tagline} Includes ${hamper.contents.slice(0, 6).join(', ')}. Packaging: ${hamper.packaging}. ${hamper.moqNote}`,
    keywords: buildPageKeywords([
      hamper.name,
      hamper.tier,
      ...hamper.ideal,
      ...hamper.contents.slice(0, 6),
    ]),
    openGraph: {
      title: `${hamper.name} — ${hamper.priceDisplay} | Vinoro Hampers`,
      description: `${hamper.tagline} Packaging: ${hamper.packaging}.`,
      images: [{ url: hamper.image, alt: hamper.name }],
    },
  }
}

export default async function HamperDetailPage({ params }: Props) {
  const { slug } = await params
  const hamper = hampers.find((h) => h.slug === slug)
  if (!hamper) notFound()

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinorohampers.com'

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: hamper.name,
    description: `${hamper.tagline} Includes: ${hamper.contents.join(', ')}. Packaging: ${hamper.packaging}.`,
    image: `${siteUrl}${hamper.image}`,
    sku: `VIN-${hamper.number}`,
    brand: {
      '@type': 'Brand',
      name: 'Vinoro Hampers',
    },
    offers: {
      '@type': 'Offer',
      url: `${siteUrl}/hampers/${hamper.slug}`,
      priceCurrency: 'INR',
      price: hamper.price,
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Vinoro Hampers',
      },
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: hamper.name, item: `${siteUrl}/hampers/${hamper.slug}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([productSchema, breadcrumbSchema]) }}
      />
      <HamperDetailClient hamper={hamper} />
    </>
  )
}
