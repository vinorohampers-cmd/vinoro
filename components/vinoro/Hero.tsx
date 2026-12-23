'use client'

import { ArrowDownRight, CheckCircle2, Sparkles } from 'lucide-react'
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
    <section
      id="home"
      className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#e6d8c8]/45 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#d8e3d2]/45 blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 text-left min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c18c5d]/40 bg-[#f7efe4] px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0f3a20] mb-5 max-w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c18c5d] shrink-0" />
            <span className="truncate">Curated Gifting · Chennai &amp; Pan-India</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.03] tracking-[-0.02em] text-[#0f3a20] text-balance">
            Rooted in <em className="italic font-normal text-[#c18c5d]">Tamil Nadu.</em>
            <br />
            Crafted for <em className="italic font-normal text-[#264d33]">meaning.</em>
          </h1>

          <p className="font-editorial italic text-xl sm:text-2xl text-[#264d33] mt-4">
            &ldquo;We don&apos;t gift occasions. We gift people.&rdquo;
          </p>

          <p className="text-sm sm:text-base text-[#525950] leading-relaxed mt-3.5 max-w-xl">
            Curated gift hampers, jute-wrapped succulent planters, corporate desk edits, and recognition awards — customised around your occasion, recipient, preference, and budget.
          </p>

          {/* Commercial Service Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-6 text-xs text-[#0f3a20]">
            {[
              '10+ Custom Logo Branding',
              '30+ Pan-India Bulk Delivery',
              '4–5 Days Std · 6–7 Days Branded',
            ].map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 rounded-xl bg-[#f3ede3]/85 border border-[#e2dacd] px-3 py-2.5 font-medium min-w-0"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c18c5d] shrink-0" />
                <span className="leading-snug">{point}</span>
              </div>
            ))}
          </div>

          {/* Responsive Mobile-First CTA Cluster */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mt-7">
            <a
              href="#collections"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0f3a20] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fdfcf8] shadow-[0_12px_28px_-10px_rgba(15,58,32,0.5)] hover:bg-[#194f2d] transition text-center"
            >
              <span>Explore Packages</span>
              <ArrowDownRight className="w-4 h-4 text-[#e7c97c] shrink-0" />
            </a>

            <button
              type="button"
              onClick={onOpenConcierge}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#c18c5d] bg-[#fdfcf8] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] hover:bg-[#f7efe4] transition cursor-pointer text-center"
            >
              <Sparkles className="w-4 h-4 text-[#c18c5d] shrink-0" />
              <span>AI Gift Concierge</span>
            </button>

            <a
              href={buildWhatsAppUrl('Hello Vinoro Hampers! I would like to customise a gift hamper or corporate order.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#0f3a20]/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.11em] text-[#0f3a20] hover:border-[#0f3a20] transition text-center"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Customise on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Showcase Collage — Responsive across 320px phones to 4K */}
        <div className="lg:col-span-6 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* Main Featured Showcase */}
            <button
              type="button"
              onClick={() => onQuickView(signature)}
              className="sm:col-span-7 group relative rounded-3xl overflow-hidden border border-[#ded5c6] bg-[#efe7da] shadow-lg text-left cursor-pointer min-w-0 w-full"
            >
              <div className="aspect-[4/3] sm:aspect-[3/4] w-full overflow-hidden">
                <img
                  src={signature.image}
                  alt={signature.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3a20]/92 via-[#0f3a20]/60 to-transparent p-4 sm:p-5 text-[#fdfcf8]">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#e7c97c] font-semibold block">
                  #08 · {signature.priceDisplay}
                </span>
                <p className="font-display text-xl sm:text-2xl font-semibold leading-tight mt-0.5">
                  {signature.name}
                </p>
                <p className="text-xs text-[#fdfcf8]/85 mt-1">
                  17 curated items · Tap to inspect →
                </p>
              </div>
            </button>

            {/* Stacked Secondary Showcases — 2-column row on phones, vertical stack on >=sm */}
            <div className="grid grid-cols-2 sm:grid-cols-1 sm:col-span-5 gap-3 sm:gap-4 min-w-0">
              <button
                type="button"
                onClick={() => onQuickView(deskDarling)}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#ded5c6] bg-[#efe7da] shadow-md text-left cursor-pointer min-w-0"
              >
                <div className="aspect-[4/3] w-full h-full overflow-hidden">
                  <img
                    src={deskDarling.image}
                    alt={deskDarling.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3a20]/92 via-[#0f3a20]/50 to-transparent p-3 sm:p-4 text-white">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#e7c97c] font-semibold block truncate">
                    Corporate · {deskDarling.priceDisplay}
                  </span>
                  <p className="font-display text-base sm:text-lg font-semibold leading-tight truncate">
                    {deskDarling.name}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onQuickView(nourishBox)}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#ded5c6] bg-[#efe7da] shadow-md text-left cursor-pointer min-w-0"
              >
                <div className="aspect-[4/3] w-full h-full overflow-hidden">
                  <img
                    src={nourishBox.image}
                    alt={nourishBox.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3a20]/92 via-[#0f3a20]/50 to-transparent p-3 sm:p-4 text-white">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#e7c97c] font-semibold block truncate">
                    Mumma · {nourishBox.priceDisplay}
                  </span>
                  <p className="font-display text-base sm:text-lg font-semibold leading-tight truncate">
                    {nourishBox.name}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
