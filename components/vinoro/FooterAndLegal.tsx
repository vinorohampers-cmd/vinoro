'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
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
      <footer id="contact" className="vn-footer">
        <div className="vn-footer-main vn-section-wrap">
          <div className="vn-footer-brand">
            <div className="vn-brand-logo">
              <img
                src="/vinoro-logo.jpeg"
                alt="Vinoro Hampers Logo"
                className="vn-brand-logo-image"
              />
              <div className="vn-brand-text">
                <h1 className="!text-white">Vinoro Hampers</h1>
                <p>ROOTED IN TAMIL NADU</p>
              </div>
            </div>

            <h2>
              Gift with Vinoro.
              <br />
              <em>Let your gift say more.</em>
            </h2>

            <p className="text-[#e2e9df] text-base leading-relaxed mt-2 mb-5 max-w-md">
              Thoughtful gifting, rooted in Tamil Nadu. Made to be remembered — curated by {FOUNDER_NAME} ({FOUNDER_ROLE}).
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/#collections" className="vn-btn vn-btn-gold">
                <span>Shop thoughtful hampers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/#corporate" className="vn-btn vn-btn-footer-outline">
                <span>Corporate gifting</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={onOpenConcierge}
                className="vn-btn vn-btn-footer-outline"
              >
                <Sparkles className="w-4 h-4 text-[#d8b77d]" />
                <span>AI Purpose Concierge</span>
              </button>
            </div>
          </div>

          <div className="vn-footer-links">
            <div>
              <b>EXPLORE &amp; POLICIES</b>
              <Link href="/#collections">Shop all 12 hampers</Link>
              <Link href="/#special-collections">Green Gifting &amp; Legacy Awards</Link>
              <Link href="/#customise">Build your hamper</Link>
              <Link href="/about">About Vinoro Hampers</Link>
              <Link href="/#corporate">Corporate gifting</Link>
              <Link href="/shipping-policy">Shipping &amp; Bulk Policy</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-of-service">Terms of Service</Link>
            </div>

            <div>
              <b>GET IN TOUCH</b>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail className="w-4 h-4 text-[#d8b77d] shrink-0" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a href="tel:+919790578153">
                <Phone className="w-4 h-4 text-[#d8b77d] shrink-0" />
                <span>+91 97905 78153</span>
              </a>
              <span className="flex items-start gap-2 text-[#e5eae0] text-sm py-1.5">
                <MapPin className="w-4 h-4 text-[#d8b77d] shrink-0 mt-0.5" />
                <span>{STUDIO_LOCATION}</span>
              </span>
              <a
                href="https://www.instagram.com/vinorohampers?jplx=MTNma3Jucmlvc3JhOA=="
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="w-4 h-4 text-[#d8b77d] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
              <p className="text-xs text-[#d4dfd1] leading-relaxed mt-3">
                Chennai: 50% advance &amp; 50% on delivery. Pan-India bulk delivery (30+): full payment before dispatch. Delivery charges confirmed in your quote.
              </p>
            </div>
          </div>
        </div>

        <div className="vn-section-wrap py-5 border-b border-white/15">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#d8b77d] mb-2">
            Explore Gifting by Occasion &amp; Purpose
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-white/80">
            {OCCASION_PAGES.map((occ) => (
              <Link
                key={occ.slug}
                href={`/occasions/${occ.slug}`}
                className="hover:text-[#d8b77d] underline underline-offset-4"
              >
                {occ.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="vn-footer-bottom vn-section-wrap">
          <span>© {new Date().getFullYear()} Vinoro Hampers. All rights reserved.</span>
          <span>MADE WITH INTENTION · MADE WITH LOVE</span>
          <a href="#home" className="text-white/85 hover:text-[#d8b77d] no-underline">
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* Floating AI Gift Finder + Official WhatsApp Trigger */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenConcierge}
          aria-label="Open AI Gift Purpose Concierge"
          className="inline-flex items-center gap-2 rounded-full bg-[#fffdf8] border border-[#bd925c] text-[#103f29] px-4 py-3 text-xs font-extrabold shadow-lg hover:bg-[#f7efe4] transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#bd925c]" />
          <span className="hidden sm:inline">AI Gift Finder</span>
        </button>

        <a
          href={buildWhatsAppUrl('Hello Vinoro Hampers! I would like assistance choosing a hamper.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Vinoro Hampers on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] border-2 border-[#fffdf8] text-white flex items-center justify-center shadow-lg hover:scale-105 hover:bg-[#20bd5a] transition"
        >
          <WhatsAppIcon className="w-7 h-7" variant="white" />
        </a>
      </div>
    </>
  )
}
