import type { Metadata } from 'next'
import { PolicyPageClient, type PolicySection } from '@/components/vinoro/PolicyPageClient'

export const metadata: Metadata = {
  title: 'Shipping & Bulk Policy',
  description:
    'Chennai doorstep delivery, Pan-India bulk delivery for 30+ hampers, distance-based delivery charges, and standard (4–5 working days) vs branded (6–7 working days) dispatch timelines.',
}

const SECTIONS: PolicySection[] = [
  {
    heading: 'Where we deliver',
    bullets: [
      'Chennai: we deliver to all areas of Chennai.',
      'Pan-India: we ship across India for bulk orders of 30 hampers or more.',
    ],
  },
  {
    heading: 'Delivery charges',
    paragraphs: [
      'Delivery charges depend on the distance. We confirm the exact charge in your quote, before you make any payment.',
    ],
  },
  {
    heading: 'Dispatch time',
    bullets: [
      'Standard hampers: dispatched within 4 to 5 working days from the day we receive your payment.',
      'Branded or customised hampers (logo, custom ribbon, special inserts): dispatched within 6 to 7 working days from the day we receive your payment and you approve the design.',
      'Working days do not include Sundays and public holidays.',
    ],
  },
  {
    heading: 'Urgent orders',
    paragraphs: [
      'We accept urgent orders depending on availability. Any extra charge will be shared in your quote.',
    ],
  },
  {
    heading: 'Bulk and Pan-India orders',
    bullets: [
      'Logo branding and bulk pricing are available from 10 hampers.',
      'Pan-India delivery is available for 30 hampers or more.',
      'Pan-India orders need full payment before dispatch.',
      'We send Pan-India orders through a trusted courier partner.',
    ],
  },
  {
    heading: 'If your hamper arrives damaged',
    paragraphs: [
      'Please contact us within 48 hours of delivery and send clear photos or a video of the package and the damage. We will replace the damaged hamper or item.',
    ],
  },
  {
    heading: 'If your delivery is delayed',
    paragraphs: [
      "If the delay is from our side or the courier's, we will refund your delivery charge. This does not apply when the delay is because of a wrong address, the receiver not being available, or things beyond our control such as weather or strikes.",
    ],
  },
  {
    heading: 'Contact us',
    paragraphs: ['WhatsApp / Phone: +91 97905 78153 · Email: vinorohampers@gmail.com'],
  },
]

export default function ShippingPolicyPage() {
  return (
    <PolicyPageClient
      eyebrow="Vinoro Hampers · Policies"
      title="Shipping & Bulk Policy"
      intro="At Vinoro Hampers, we want every hamper to reach you on time and in perfect condition. Here is how our delivery works."
      sections={SECTIONS}
    />
  )
}
