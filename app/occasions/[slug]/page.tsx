import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { OccasionDetailClient } from '@/components/vinoro/OccasionDetailClient'
import { buildPageKeywords, getHampersForOccasion, OCCASION_PAGES } from '@/data/seo'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return OCCASION_PAGES.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const occasion = OCCASION_PAGES.find((p) => p.slug === slug)
  if (!occasion) return {}

  return {
    title: occasion.metaTitle,
    description: occasion.metaDescription,
    keywords: buildPageKeywords(occasion.keywords),
    openGraph: {
      title: occasion.metaTitle,
      description: occasion.metaDescription,
    },
  }
}

export default async function OccasionPage({ params }: Props) {
  const { slug } = await params
  const occasion = OCCASION_PAGES.find((p) => p.slug === slug)
  if (!occasion) notFound()

  const matchingHampers = getHampersForOccasion(occasion)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinorohampers.com'

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: occasion.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: occasion.title,
    itemListElement: matchingHampers.map((h, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: h.name,
      url: `${siteUrl}/hampers/${h.slug}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, listSchema]) }}
      />
      <OccasionDetailClient occasion={occasion} matchingHampers={matchingHampers} />
    </>
  )
}
