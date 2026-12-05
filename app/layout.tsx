import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { CONTACT_EMAIL, FOUNDER_NAME, WHATSAPP_NUMBER } from '@/data/hampers'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinorohampers.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vinoro Hampers | Purpose-Driven Luxury Gifting Rooted in Tamil Nadu',
    template: '%s | Vinoro Hampers',
  },
  description:
    'Thoughtfully curated luxury, corporate, and new-mother gift hampers inspired by the traditions and women-led craftsmanship of Tamil Nadu. Serving Chennai & Pan-India bulk orders (30+).',
  keywords: [
    'Vinoro Hampers',
    'corporate gifting Chennai',
    'Tamil Nadu artisan gift hampers',
    'new mother gift box India',
    'eco-friendly corporate gifts',
    'custom Diwali hampers Chennai',
    'wedding return gifts Tamil Nadu',
    'women SHG artisanal hampers',
  ],
  authors: [{ name: FOUNDER_NAME }],
  creator: 'Vinoro Hampers',
  publisher: 'Vinoro Hampers',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Vinoro Hampers',
    title: 'Vinoro Hampers | Rooted in Tamil Nadu. Crafted for Meaning.',
    description:
      'Curated artisanal hampers for individual milestones, new mothers, and corporate gifting. Standard dispatch: 4–5 working days · Branded orders: 6–7 working days.',
    images: [
      {
        url: '/images/vinoro-signature.jpg',
        width: 1086,
        height: 1448,
        alt: 'The Vinoro Signature Luxury Hamper',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vinoro Hampers | Rooted in Tamil Nadu',
    description:
      'Purpose-driven artisanal hampers for personal, new-mother, and corporate gifting across Chennai & Pan-India.',
    images: ['/images/vinoro-signature.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0f3a20',
  width: 'device-width',
  initialScale: 1,
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Vinoro Hampers',
  description:
    'Curated artisanal, corporate, and new-mother gift hampers rooted in Tamil Nadu craftsmanship.',
  url: siteUrl,
  telephone: `+${WHATSAPP_NUMBER}`,
  email: CONTACT_EMAIL,
  founder: {
    '@type': 'Person',
    name: FOUNDER_NAME,
    jobTitle: 'Founder & Elegance Alchemist',
  },
  areaServed: [
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'Country', name: 'India' },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mugappair',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  priceRange: '₹599 - ₹3,999',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-[#0f3a20] selection:text-[#fdfcf8]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
