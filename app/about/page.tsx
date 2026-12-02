import type { Metadata } from 'next'
import { AboutPageClient } from '@/components/vinoro/AboutPageClient'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Vinoro Hampers is customised because we don't believe in a one-size-fits-all approach to gifting. Discover how we craft personal gifting experiences in Tamil Nadu.",
}

export default function AboutPage() {
  return <AboutPageClient />
}
