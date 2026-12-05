import type { Metadata } from 'next'
import { PolicyPageClient, type PolicySection } from '@/components/vinoro/PolicyPageClient'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service for enquiries, quotes, payment, cancellation, allergens, and custom branding with Vinoro Hampers, Chennai.',
}

const SECTIONS: PolicySection[] = [
  {
    heading: 'About us',
    paragraphs: ['Vinoro Hampers is based in Mugappair, Chennai, Tamil Nadu.'],
  },
  {
    heading: 'Enquiries and quotes',
    paragraphs: [
      'Our website collects enquiries and quote requests. Your order is confirmed only after we send you a quote and you confirm it with your payment.',
    ],
  },
  {
    heading: 'Pricing',
    paragraphs: [
      'Prices shown on the website are per hamper. Bulk, branding, urgent and delivery charges are confirmed in your quote. Prices may change before an order is confirmed.',
    ],
  },
  {
    heading: 'Payment',
    bullets: [
      'Chennai orders: 50% advance to confirm your order, and the remaining 50% at the time of delivery.',
      'Pan-India orders: full payment before dispatch.',
      'We accept UPI and bank transfer.',
    ],
  },
  {
    heading: 'Cancellation',
    paragraphs: [
      'You can cancel your order before production starts, and we will refund your advance. Once production has started, the order cannot be cancelled. Customised and branded orders cannot be refunded once production begins.',
    ],
  },
  {
    heading: 'Damaged items and returns',
    paragraphs: [
      'If your hamper arrives damaged, we will replace it as explained in our Shipping & Bulk Policy. Since our hampers include food items, we cannot accept returns for change of mind.',
    ],
  },
  {
    heading: 'Product substitutions',
    paragraphs: [
      'If an item is not available, we may replace it with a similar item of the same or higher value. We will let you know whenever possible.',
    ],
  },
  {
    heading: 'Food and allergies',
    paragraphs: [
      'Our hampers may contain nuts, honey, millet, dairy and other allergens. Please tell us about any allergies before you order. Storage and best-before details are shared with your order.',
    ],
  },
  {
    heading: 'Custom branding',
    paragraphs: [
      'Please send us only logos and artwork that you have the right to use. We start production only after you approve the final design.',
    ],
  },
  {
    heading: 'Things beyond our control',
    paragraphs: [
      'We are not responsible for delays or losses caused by events beyond our control.',
    ],
  },
  {
    heading: 'Governing law',
    paragraphs: [
      'These terms follow the laws of India. Any dispute will fall under the courts in Chennai.',
    ],
  },
  {
    heading: 'Contact us',
    paragraphs: ['Email: vinorohampers@gmail.com · Phone / WhatsApp: +91 97905 78153'],
  },
]

export default function TermsOfServicePage() {
  return (
    <PolicyPageClient
      eyebrow="Vinoro Hampers · Policies"
      title="Terms of Service"
      intro="By sending an enquiry or placing an order with Vinoro Hampers, you agree to these terms."
      sections={SECTIONS}
    />
  )
}
