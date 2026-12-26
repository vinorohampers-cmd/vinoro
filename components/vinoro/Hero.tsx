'use client'

import { ArrowRight, ArrowUpRight, Check, Leaf, Sparkles } from 'lucide-react'
import { buildWhatsAppUrl, hampers, type HamperProduct } from '@/data/hampers'
import { WhatsAppIcon } from './Header'

interface HeroProps {
  onOpenConcierge: () => void
  onQuickView: (hamper: HamperProduct) => void
}

export function Hero({ onOpenConcierge, onQuickView }: HeroProps) {
  const signature = hampers.find((h) => h.id === 'vinoro-signature')!
  const deskDarling = hampers.find((h) => h.id === 'desk-darling')!
  const nourishBox = hampers.find((h) => h.id === 'nourish-box')!

  return (
    <section id="home" className="vn-hero">
      <div className="vn-hero-content">
        <span className="vn-eyebrow">
          <i aria-hidden="true" />
          <span>THE ART OF GIVING, REIMAGINED</span>
        </span>

        <h1>
          Rooted in <em>Tamil Nadu.</em>
          <br />
          Crafted for <em>meaning.</em>
        </h1>

        <p className="vn-hero-quote">
          &ldquo;We don&apos;t gift occasions. We gift people.&rdquo;
        </p>

        <p className="vn-hero-desc">
          Thoughtfully curated hampers, jute-wrapped planters, corporate desk essentials, and legacy awards bringing together local treasures and personalised touches.
        </p>

        <div className="vn-hero-trust-highlights">
          {[
            '10+ Custom Logo Branding',
            '30+ Pan-India Bulk Delivery',
            '4–5 Days Std · 6–7 Days Branded',
          ].map((point) => (
            <div key={point} className="vn-trust-item">
              <span className="w-[18px] h-[18px] rounded-full border border-[#c6a875] text-[#a9854d] grid place-items-center shrink-0">
                <Check className="w-3 h-3" />
              </span>
              <span>{point}</span>
            </div>
          ))}
        </div>

        <div className="vn-hero-buttons">
          <a href="#collections" className="vn-btn vn-btn-dark">
            <span>Explore hampers</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button type="button" onClick={onOpenConcierge} className="vn-btn vn-btn-outline">
            <Sparkles className="w-4 h-4 text-[#bd925c]" />
            <span>AI Gift Finder</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <a
            href={buildWhatsAppUrl(
              'Hello Vinoro Hampers! I would like to customise a gift hamper or corporate order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="vn-btn vn-btn-outline"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Customise on WhatsApp</span>
          </a>
        </div>

        <div className="vn-hero-note">
          <span className="vn-hero-note-icon">
            <Leaf className="w-4 h-4" />
          </span>
          <p className="m-0">
            Thoughtfully chosen. Beautifully presented. <b>Made to be remembered.</b>
          </p>
        </div>
      </div>

      <div className="vn-hero-gallery">
        <button
          type="button"
          onClick={() => onQuickView(signature)}
          className="vn-hero-main-image group text-left border-0 p-0"
          aria-label={`Inspect ${signature.name}`}
        >
          <img src={signature.image} alt={`${signature.name} luxury hamper`} />
          <span className="absolute left-3.5 bottom-3.5 rounded bg-[#103f29]/90 px-3 py-1.5 text-xs font-semibold text-[#fffdf8] backdrop-blur-xs">
            #08 {signature.name} · {signature.priceDisplay}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onQuickView(deskDarling)}
          className="vn-hero-side-image group text-left border-0 p-0"
          aria-label={`Inspect ${deskDarling.name}`}
        >
          <img src={deskDarling.image} alt={`${deskDarling.name} corporate hamper`} />
          <span className="absolute left-3 bottom-3 rounded bg-[#fbf9f4]/92 px-2.5 py-1 text-[11px] font-bold text-[#103f29]">
            {deskDarling.name} · {deskDarling.priceDisplay}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onQuickView(nourishBox)}
          className="vn-hero-side-image group text-left border-0 p-0"
          aria-label={`Inspect ${nourishBox.name}`}
        >
          <img src={nourishBox.image} alt={`${nourishBox.name} Mumma Collection hamper`} />
          <span className="absolute left-3 bottom-3 rounded bg-[#fbf9f4]/92 px-2.5 py-1 text-[11px] font-bold text-[#103f29]">
            {nourishBox.name} · {nourishBox.priceDisplay}
          </span>
        </button>
      </div>
    </section>
  )
}
