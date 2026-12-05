'use client'

import { ArrowDownRight, CheckCircle2, Sparkles } from 'lucide-react'
import type { HamperProduct } from '@/data/hampers'
import { hampers } from '@/data/hampers'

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
      className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle organic radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#e6d8c8]/45 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#d8e3d2]/45 blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c18c5d]/40 bg-[#f7efe4] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0f3a20] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c18c5d]" />
            Curated Artisan Gifting · Chennai &amp; Pan-India
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#0f3a20] text-balance">
            Rooted in <em className="italic font-normal text-[#c18c5d]">Tamil Nadu.</em>
            <br />
            Crafted for <em className="italic font-normal text-[#264d33]">meaning.</em>
          </h1>

          <p className="font-editorial italic text-xl sm:text-2xl text-[#264d33] mt-5">
            &ldquo;We don&apos;t gift occasions. We gift people.&rdquo;
          </p>

          <p className="text-sm sm:text-base text-[#5d635a] leading-relaxed mt-4 max-w-xl">
            Every Vinoro hamper brings together women-led Tamil Nadu food collectives, botanical skincare, and zero-plastic bamboo keepsakes — tailored for individual milestones, new mothers, and memorable corporate gifting.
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
                className="flex items-center gap-2 rounded-xl bg-[#f3ede3]/80 border border-[#e2dacd] px-3 py-2 font-medium"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c18c5d] shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          {/* Primary CTA Cluster */}
          <div className="flex flex-wrap items-center gap-3 mt-8">
            <a
              href="#collections"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0f3a20] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#fdfcf8] shadow-[0_12px_28px_-10px_rgba(15,58,32,0.5)] hover:bg-[#194f2d] hover:-translate-y-0.5 transition"
            >
              <span>Explore 12 Curations</span>
              <ArrowDownRight className="w-4 h-4 text-[#e7c97c]" />
            </a>

            <button
              type="button"
              onClick={onOpenConcierge}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#c18c5d] bg-[#fdfcf8] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0f3a20] hover:bg-[#f7efe4] hover:-translate-y-0.5 transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#c18c5d]" />
              <span>AI Gift Purpose Concierge</span>
            </button>

            <a
              href="#build-your-own"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#264d33] hover:text-[#c18c5d] underline underline-offset-4 transition"
            >
              Or build custom hamper →
            </a>
          </div>
        </div>

        {/* Right Editorial Collage (The Gift Studio + Uncommon Goods aesthetic) */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* Main Featured Showcase */}
            <button
              type="button"
              onClick={() => onQuickView(signature)}
              className="col-span-7 group relative rounded-3xl overflow-hidden border border-[#ded5c6] bg-[#efe7da] shadow-lg text-left cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={signature.image}
                  alt={signature.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3a20]/90 via-[#0f3a20]/55 to-transparent p-4 sm:p-5 text-[#fdfcf8]">
                <span className="text-[9px] uppercase tracking-[0.18em] text-[#e7c97c] font-semibold">
                  Flagship · {signature.priceDisplay}
                </span>
                <p className="font-display text-lg sm:text-xl font-semibold leading-tight mt-0.5">
                  {signature.name}
                </p>
                <p className="text-[11px] text-[#fdfcf8]/80 mt-1">
                  17 curated items · Click to inspect contents →
                </p>
              </div>
            </button>

            {/* Stacked Secondary Showcases */}
            <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onQuickView(deskDarling)}
                className="group relative flex-1 rounded-3xl overflow-hidden border border-[#ded5c6] bg-[#efe7da] shadow-md text-left cursor-pointer"
              >
                <div className="aspect-[4/3] w-full h-full overflow-hidden">
                  <img
                    src={deskDarling.image}
                    alt={deskDarling.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3a20]/90 via-[#0f3a20]/45 to-transparent p-3 sm:p-4 text-white">
                  <span className="text-[9px] uppercase tracking-[0.15em] text-[#e7c97c] font-semibold">
                    Corporate · {deskDarling.priceDisplay}
                  </span>
                  <p className="font-display text-sm sm:text-base font-semibold leading-tight">
                    {deskDarling.name}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onQuickView(nourishBox)}
                className="group relative flex-1 rounded-3xl overflow-hidden border border-[#ded5c6] bg-[#efe7da] shadow-md text-left cursor-pointer"
              >
                <div className="aspect-[4/3] w-full h-full overflow-hidden">
                  <img
                    src={nourishBox.image}
                    alt={nourishBox.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3a20]/90 via-[#0f3a20]/45 to-transparent p-3 sm:p-4 text-white">
                  <span className="text-[9px] uppercase tracking-[0.15em] text-[#e7c97c] font-semibold">
                    Mama Collection · {nourishBox.priceDisplay}
                  </span>
                  <p className="font-display text-sm sm:text-base font-semibold leading-tight">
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
