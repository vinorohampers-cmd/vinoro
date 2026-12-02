'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Mail, Phone, Sparkles, X } from 'lucide-react'
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  FOUNDER_NAME,
  FOUNDER_ROLE,
} from '@/data/hampers'
import { OCCASION_PAGES } from '@/data/seo'
import { WhatsAppIcon } from './Header'
import type { LegalDocType } from './types'

interface FooterAndLegalProps {
  onOpenConcierge: () => void
}

const LEGAL_CONTENT: Record<
  Exclude<LegalDocType, null>,
  { title: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Privacy Policy — Vinoro Hampers',
    paragraphs: [
      'Vinoro Hampers collects contact details (name, phone/WhatsApp number, email, delivery city, and customisation preferences) solely to prepare curated gift proposals, fulfil hamper orders, and coordinate Chennai or Pan-India deliveries.',
      'We never sell, rent, or trade customer or recipient contact lists with third parties. Inquiries submitted via our website are logged securely with our Chennai studio team.',
      `To update or delete your inquiry data at any time, write to ${CONTACT_EMAIL} or message +91 97905 78153.`,
    ],
  },
  terms: {
    title: 'Terms of Service & Order Confirmation',
    paragraphs: [
      'Standard and custom corporate orders are confirmed upon approval of hamper contents, branding proofs (for 10+ hampers), and advance payment confirmation.',
      'Because our gourmet delicacies (Millet Laddoo, Dates Chocolate, Pure Honey, Nutri 70) and artisan crafts are prepared in fresh small batches, confirmed orders require 4–5 working days for dispatch.',
      'In rare cases where a seasonal artisan item is unavailable, Vinoro Hampers substitutes an item of equal or higher artisanal value with client approval.',
    ],
  },
  shipping: {
    title: 'Shipping, Chennai Delivery & Pan-India Bulk Policy',
    paragraphs: [
      'Chennai Delivery: Doorstep delivery is available across all neighbourhoods in Chennai for both individual gift hampers and bulk orders.',
      'Pan-India Bulk Delivery: Insured nationwide courier & freight logistics are available for orders of 30 hampers and above.',
      'Dispatch Timeline: All confirmed orders are curated, quality-checked, personalized with handwritten notes, and dispatched within 4–5 working days.',
    ],
  },
}

export function FooterAndLegal({ onOpenConcierge }: FooterAndLegalProps) {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null)

  return (
    <>
      <footer
        id="contact"
        className="rounded-t-[2.5rem] sm:rounded-t-[4rem] bg-[#0f3a20] text-[#fdfcf8] pt-16 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e7c97c]">
              A Thoughtful Gesture, Beautifully Made
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.04] tracking-tight">
              Gift with Vinoro.
              <br />
              <em className="italic font-normal text-[#e7c97c]">Let your gift say more.</em>
            </h2>
            <p className="font-editorial italic text-2xl text-[#e7c97c]/95 max-w-md pt-2">
              &ldquo;A thoughtful gift is remembered long after it is opened.&rdquo;
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={buildWhatsAppUrl('Hello Vinoro Hampers! I would like to start a gifting conversation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#c6a34b] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0f3a20] hover:bg-[#d8b760] transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Start Gifting Conversation
              </a>
              <button
                type="button"
                onClick={onOpenConcierge}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white/10 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#e7c97c]" />
                Ask AI Purpose Concierge
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-white/20 lg:pl-12 flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-[#c6a34b]/80 shadow-md">
                <img
                  src="/vinoro-logo.jpeg"
                  alt="Vinoro Hampers"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-xl font-semibold">{FOUNDER_NAME}</p>
                <p className="text-xs text-white/75">{FOUNDER_ROLE}, Vinoro Hampers</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <a
                href="tel:+919790578153"
                className="flex items-center gap-2.5 text-white hover:text-[#e7c97c] transition"
              >
                <Phone className="w-4 h-4 text-[#e7c97c]" />
                <span className="tabular-nums">+91 97905 78153</span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 text-white hover:text-[#e7c97c] transition"
              >
                <Mail className="w-4 h-4 text-[#e7c97c]" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>

            <div className="text-xs text-white/75 space-y-1.5 leading-relaxed">
              <p className="font-semibold text-white">
                Individual Gifting · Corporate Gifting · Mama Collection · Bespoke Hampers
              </p>
              <p>
                Currently serving all areas of Chennai. Pan-India insured bulk delivery available for orders of 30 hampers and above.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-white/75 pt-2">
              <Link
                href="/about"
                className="hover:text-[#e7c97c] underline underline-offset-4"
              >
                About Vinoro
              </Link>
              <button
                type="button"
                onClick={() => setLegalDoc('shipping')}
                className="hover:text-[#e7c97c] underline underline-offset-4 cursor-pointer"
              >
                Shipping &amp; Bulk Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-[#e7c97c] underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-[#e7c97c] underline underline-offset-4 cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto py-8 border-b border-white/15">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e7c97c] mb-3">
            Explore Gifting by Occasion &amp; Purpose
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/80">
            {OCCASION_PAGES.map((occ) => (
              <Link
                key={occ.slug}
                href={`/occasions/${occ.slug}`}
                className="hover:text-[#e7c97c] underline underline-offset-4"
              >
                {occ.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-white/55">
          <span>© {new Date().getFullYear()} Vinoro Hampers · Rooted in Tamil Nadu</span>
          <span>Chennai Local · Pan-India Bulk (30+ Hampers)</span>
        </div>
      </footer>

      {/* Floating Concierge & WhatsApp Quick Triggers */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenConcierge}
          aria-label="Open AI Gift Purpose Concierge"
          className="inline-flex items-center gap-2 rounded-full bg-[#fdfcf8] border border-[#c18c5d] text-[#0f3a20] px-4 py-3 text-xs font-bold shadow-lg hover:bg-[#f7efe4] transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#c18c5d]" />
          <span className="hidden sm:inline">AI Gift Finder</span>
        </button>

        <a
          href={buildWhatsAppUrl('Hello Vinoro Hampers! I would like assistance choosing a hamper.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Vinoro Hampers on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] border-2 border-[#fdfcf8] text-white flex items-center justify-center shadow-lg hover:scale-105 hover:bg-[#20bd5a] transition"
        >
          <WhatsAppIcon className="w-7 h-7" variant="white" />
        </a>
      </div>

      {/* Legal & Shipping Policy Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f3a20]/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={LEGAL_CONTENT[legalDoc].title}
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#fdfcf8] border border-[#ded5c6] p-6 sm:p-8 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-[#0f3a20]">
                {LEGAL_CONTENT[legalDoc].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full border border-[#ded5c6] flex items-center justify-center text-[#0f3a20] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-[#5d635a] leading-relaxed">
              {LEGAL_CONTENT[legalDoc].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
