'use client'

import Link from 'next/link'
import { Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  FOUNDER_NAME,
  FOUNDER_ROLE,
  STUDIO_LOCATION,
} from '@/data/hampers'
import { OCCASION_PAGES } from '@/data/seo'
import { WhatsAppIcon } from './Header'

interface FooterAndLegalProps {
  onOpenConcierge: () => void
}

export function FooterAndLegal({ onOpenConcierge }: FooterAndLegalProps) {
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
              <p className="flex items-center gap-2.5 text-white/85 text-xs">
                <MapPin className="w-4 h-4 text-[#e7c97c] shrink-0" />
                <span>{STUDIO_LOCATION}</span>
              </p>
            </div>

            <div className="text-xs text-white/75 space-y-1.5 leading-relaxed">
              <p className="font-semibold text-white">
                Individual Gifting · Corporate Gifting · The Mumma Collection · Bespoke Hampers
              </p>
              <p>
                Delivering to all areas of Chennai (50% advance &amp; 50% on delivery). Pan-India bulk delivery for 30+ hampers (full payment before dispatch). Delivery charges depend on distance and are confirmed in your quote.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-white/85 pt-2">
              <Link
                href="/about"
                className="hover:text-[#e7c97c] underline underline-offset-4"
              >
                About Vinoro
              </Link>
              <Link
                href="/shipping-policy"
                className="hover:text-[#e7c97c] underline underline-offset-4"
              >
                Shipping &amp; Bulk Policy
              </Link>
              <Link
                href="/privacy-policy"
                className="hover:text-[#e7c97c] underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="hover:text-[#e7c97c] underline underline-offset-4"
              >
                Terms of Service
              </Link>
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
          <span>Chennai Local · Pan-India Bulk Delivery (30+ Hampers)</span>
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
    </>
  )
}
