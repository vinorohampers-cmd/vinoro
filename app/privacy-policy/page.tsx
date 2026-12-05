import type { Metadata } from 'next'
import { PolicyPageClient, type PolicySection } from '@/components/vinoro/PolicyPageClient'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Vinoro Hampers (Mugappair, Chennai) collects, uses, and protects your enquiry, delivery, and AI gift assistant details.',
}

const SECTIONS: PolicySection[] = [
  {
    heading: 'What we collect',
    bullets: [
      'Your name, mobile number and email address',
      'Your delivery address',
      'Your company name, for corporate orders',
      'Event dates and any branding or customisation details you share',
      'The messages you type into our AI gift assistant',
    ],
  },
  {
    heading: 'Why we collect it',
    bullets: [
      'To reply to your enquiry and send you a quote',
      'To prepare, deliver and invoice your order',
      'To contact you about your order',
    ],
  },
  {
    heading: 'Who we share it with',
    paragraphs: [
      'We never sell your information. We share it only with those who help us complete your order, such as our courier partner and payment service.',
    ],
  },
  {
    heading: 'Our AI gift assistant',
    paragraphs: [
      'The AI assistant on our website helps you choose the right hamper. Please do not type sensitive information such as bank or card details in the chat. The assistant gives suggestions only. Final prices, availability and terms are always confirmed in your quote.',
    ],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      'You can ask us to see, correct or delete the information we hold about you. Just write to us at vinorohampers@gmail.com.',
    ],
  },
  {
    heading: 'Contact us',
    paragraphs: [
      'Vinoro Hampers, Mugappair, Chennai, Tamil Nadu · Email: vinorohampers@gmail.com · Phone / WhatsApp: +91 97905 78153',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageClient
      eyebrow="Vinoro Hampers · Policies"
      title="Privacy Policy"
      intro="Your trust matters to us. This page explains what information we collect and how we use it."
      sections={SECTIONS}
    />
  )
}
