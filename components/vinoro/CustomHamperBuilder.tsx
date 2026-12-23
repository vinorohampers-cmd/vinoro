'use client'

import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react'
import {
  buildWhatsAppUrl,
  CUSTOM_PACKAGING_OPTIONS,
  DELIVERY_CHARGE_NOTE,
  DISPATCH_NOTE,
  hampers,
  PAYMENT_TERMS_NOTE,
  SPECIAL_COLLECTIONS,
} from '@/data/hampers'
import { WhatsAppIcon } from './Header'

const BASE_CHOICES = [
  ...hampers.map((h) => `#${h.number} ${h.name} (${h.priceDisplay})`),
  ...SPECIAL_COLLECTIONS.map((c) => `${c.name} (${c.startingPriceLine})`),
  'Fully Customised Hamper (Choose your own products & budget)',
]

export function CustomHamperBuilder() {
  const [selectedBase, setSelectedBase] = useState(BASE_CHOICES[BASE_CHOICES.length - 1])
  const [packaging, setPackaging] = useState(CUSTOM_PACKAGING_OPTIONS[1])
  const [quantity, setQuantity] = useState(10)
  const [occasion, setOccasion] = useState('')
  const [customNotes, setCustomNotes] = useState('')

  const whatsappMessage = [
    'Hello Vinoro Hampers! I would like to customise an order:',
    `Selection / Base: ${selectedBase}`,
    `Preferred Packaging: ${packaging}`,
    `Quantity: ${quantity} pieces/hampers`,
    occasion.trim() ? `Occasion / Recipient: ${occasion.trim()}` : '',
    customNotes.trim() ? `Customisation Request (Items / Logo / Card): ${customNotes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage)

  return (
    <section
      id="customise"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fdfcf8]"
    >
      <div id="build-your-own" className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d] mb-2">
              Made for You · Direct WhatsApp Customisation
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#0f3a20] tracking-tight">
              Your hamper. <em className="italic font-normal text-[#c18c5d]">Your way.</em>
            </h2>
          </div>
          <p className="text-sm text-[#525950] max-w-md leading-relaxed">
            Want to swap products, match your event theme, add company branding, or build around a specific budget? Share your preferences and continue directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Clean Customisation Inputs */}
          <div className="lg:col-span-7 rounded-3xl border border-[#ded5c6] bg-[#f3ede3]/65 p-5 sm:p-8 space-y-5 min-w-0">
            <div>
              <label
                htmlFor="custom-base-select"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] mb-2"
              >
                01. Package or Collection to Customise
              </label>
              <select
                id="custom-base-select"
                value={selectedBase}
                onChange={(e) => setSelectedBase(e.target.value)}
                className="w-full rounded-2xl border border-[#ded5c6] bg-[#fdfcf8] px-4 py-3 text-sm text-[#0f3a20] focus:border-[#c18c5d] focus:outline-none"
              >
                {BASE_CHOICES.map((choice) => (
                  <option key={choice} value={choice}>
                    {choice}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="custom-packaging-select"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] mb-2"
              >
                02. Preferred Packaging
              </label>
              <select
                id="custom-packaging-select"
                value={packaging}
                onChange={(e) => setPackaging(e.target.value)}
                className="w-full rounded-2xl border border-[#ded5c6] bg-[#fdfcf8] px-4 py-3 text-sm text-[#0f3a20] focus:border-[#c18c5d] focus:outline-none"
              >
                {CUSTOM_PACKAGING_OPTIONS.map((pkg) => (
                  <option key={pkg} value={pkg}>
                    {pkg}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="custom-qty"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] mb-2"
                >
                  03. Quantity
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[1, 10, 30, 50].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantity(preset)}
                      className={`rounded-full px-3 py-2 text-xs font-semibold border cursor-pointer tabular-nums ${
                        quantity === preset
                          ? 'bg-[#0f3a20] border-[#0f3a20] text-white'
                          : 'bg-[#fdfcf8] border-[#ded5c6] text-[#0f3a20]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                  <input
                    id="custom-qty"
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    aria-label="Custom quantity"
                    className="w-20 rounded-full border border-[#ded5c6] bg-[#fdfcf8] px-3 py-2 text-center text-xs font-bold text-[#0f3a20] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-occasion"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] mb-2"
                >
                  04. Occasion / Target Budget
                </label>
                <input
                  id="custom-occasion"
                  type="text"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  placeholder="e.g., Diwali, Baby Shower, Corporate"
                  className="w-full rounded-2xl border border-[#ded5c6] bg-[#fdfcf8] px-4 py-2.5 text-sm text-[#1e241e] focus:border-[#c18c5d] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-notes"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] mb-2"
              >
                05. What would you like customised?
              </label>
              <textarea
                id="custom-notes"
                rows={3}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="Tell us the products you want inside, logo branding, ribbon colour, or handwritten card message..."
                className="w-full rounded-2xl border border-[#ded5c6] bg-[#fdfcf8] p-3.5 text-sm text-[#1e241e] focus:border-[#c18c5d] focus:outline-none"
              />
            </div>
          </div>

          {/* Right 5 Columns: Direct WhatsApp Redirect Summary Card */}
          <aside className="lg:col-span-5 rounded-3xl bg-[#0f3a20] text-[#fdfcf8] p-6 sm:p-8 shadow-xl space-y-5 min-w-0">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e7c97c] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Customise Directly With Us</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                Send Customisation to WhatsApp
              </h3>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Total ({quantity} {quantity === 1 ? 'hamper' : 'hampers'})
                </span>
                <span className="font-display text-2xl sm:text-3xl font-semibold text-[#e7c97c] tabular-nums">
                  {quantity} Units
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#e7c97c] font-semibold pt-2 border-t border-white/15">
                {quantity >= 30
                  ? '✓ Eligible for custom branding & Pan-India bulk delivery'
                  : quantity >= 10
                  ? '✓ Eligible for custom logo branding & bulk pricing (customisation extra)'
                  : 'Minimum 10 pieces for custom logo branding · Individual gifts welcome'}
              </p>

              <p className="text-xs text-white/85 leading-relaxed">
                Exact pricing and delivery charges are confirmed in your quote on WhatsApp within 24 hours.
              </p>
            </div>

            <ul className="space-y-2 text-xs text-white/80 leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e7c97c] shrink-0 mt-0.5" />
                <span>{DISPATCH_NOTE}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e7c97c] shrink-0 mt-0.5" />
                <span>{PAYMENT_TERMS_NOTE}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e7c97c] shrink-0 mt-0.5" />
                <span>{DELIVERY_CHARGE_NOTE}</span>
              </li>
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white shadow-lg hover:bg-[#20bd5a] transition text-center"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" variant="white" />
              <span>Customise on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            <p className="text-[11px] text-center text-white/70">
              Redirects directly to WhatsApp: +91 97905 78153
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
