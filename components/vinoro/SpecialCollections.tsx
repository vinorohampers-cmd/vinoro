'use client'

import { Award, Briefcase, Check, Sprout } from 'lucide-react'
import { buildWhatsAppUrl, SPECIAL_COLLECTIONS } from '@/data/hampers'
import { WhatsAppIcon } from './Header'

const COLLECTION_ICONS = {
  'green-gifting': Sprout,
  'essential-edit': Briefcase,
  'legacy-collection': Award,
} as const

export function SpecialCollections() {
  return (
    <section
      id="special-collections"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fdfcf8] border-y border-[#e2dacd]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d] mb-2">
              Corporate, Planters &amp; Recognition Series
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#0f3a20] tracking-tight">
              Green Gifting, Essential Edit &amp;{' '}
              <em className="italic font-normal text-[#c18c5d]">Legacy Awards</em>
            </h2>
          </div>
          <p className="text-sm text-[#525950] max-w-md leading-relaxed">
            Minimum 10 pieces per order. Customisation available directly on WhatsApp (+91 97905 78153).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {SPECIAL_COLLECTIONS.map((col) => {
            const Icon = COLLECTION_ICONS[col.id as keyof typeof COLLECTION_ICONS] || Award
            return (
              <article
                key={col.id}
                id={col.slug}
                className="vinoro-card rounded-3xl p-6 sm:p-7 flex flex-col h-full min-w-0"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#f3ede3] border border-[#e2dacd] flex items-center justify-center text-[#0f3a20] shrink-0">
                    <Icon className="w-5 h-5 text-[#c18c5d]" />
                  </div>
                  <span className="rounded-full bg-[#0f3a20] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e7c97c] tabular-nums">
                    Collection {col.number}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0f3a20] leading-tight">
                    {col.name}
                  </h3>
                  {col.subtitle && (
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c18c5d] mt-1">
                      {col.subtitle}
                    </p>
                  )}
                </div>

                {/* Exact Pricing & MOQ Box */}
                <div className="mt-4 rounded-2xl bg-[#f3ede3]/85 border border-[#e2dacd] p-4 space-y-1.5">
                  {col.priceBreakdown.map((line) => (
                    <p key={line} className="text-sm font-semibold text-[#0f3a20] leading-snug">
                      {line}
                    </p>
                  ))}
                  <p className="text-xs font-medium text-[#264d33] pt-1 border-t border-[#ded5c6]">
                    {col.moqLine}
                  </p>
                </div>

                {/* Numbered Items */}
                <div className="mt-5 pt-4 border-t border-[#e8e1d5]">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] block mb-2.5">
                    Available Options ({col.items.length})
                  </span>
                  <ol className="space-y-1.5 text-sm text-[#1e241e]">
                    {col.items.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-xs font-bold text-[#c18c5d] tabular-nums mt-0.5 shrink-0">
                          {idx + 1}.
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Ideal For */}
                <div className="mt-5 pt-4 border-t border-[#e8e1d5]">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] block mb-2">
                    Ideal For
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {col.idealFor.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-[#f3ede3] border border-[#e2dacd] px-2.5 py-1 text-[11px] font-medium text-[#0f3a20]"
                      >
                        <Check className="w-2.5 h-2.5 text-[#c18c5d] shrink-0" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom-Pinned WhatsApp Customisation CTA */}
                <div className="mt-auto pt-6">
                  <a
                    href={buildWhatsAppUrl(col.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0f3a20] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fdfcf8] hover:bg-[#194f2d] transition"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Customise &amp; Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
