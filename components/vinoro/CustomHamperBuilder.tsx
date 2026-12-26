'use client'

import { useState } from 'react'
import { ArrowRight, Check, CheckCircle2, Gift, Plus } from 'lucide-react'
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

const OCCASIONS = [
  'Birthday or celebration',
  'A heartfelt thank you',
  'Festive moments',
  'Corporate gifting',
  'New mother & baby shower',
  'A little self-care',
]

const BASE_CHOICES = [
  'Fully Customised Hamper (Choose your own products & budget)',
  ...hampers.map((h) => `#${h.number} ${h.name} (${h.priceDisplay})`),
  ...SPECIAL_COLLECTIONS.map((c) => `${c.name} (${c.startingPriceLine})`),
]

export function CustomHamperBuilder() {
  const [occasion, setOccasion] = useState(OCCASIONS[0])
  const [selectedBase, setSelectedBase] = useState(BASE_CHOICES[0])
  const [packaging, setPackaging] = useState(CUSTOM_PACKAGING_OPTIONS[0])
  const [quantity, setQuantity] = useState(10)
  const [customNotes, setCustomNotes] = useState('')

  const whatsappMessage = [
    'Hello Vinoro Hampers!',
    '',
    'I would like to create a customised hamper order.',
    '',
    `Occasion: ${occasion}`,
    `Package / Base: ${selectedBase}`,
    `Preferred Packaging: ${packaging}`,
    `Quantity: ${quantity} ${quantity === 1 ? 'hamper' : 'hampers'}`,
    '',
    `Personal Message & Customisation Details:\n${customNotes.trim() || 'Looking for custom product & branding recommendations.'}`,
    '',
    'Please share available choices, final pricing and delivery estimate.',
    'Thank you!',
  ].join('\n')

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage)

  return (
    <section id="customise" className="vn-builder vn-section-wrap">
      <div id="build-your-own" className="vn-center-heading">
        <span className="vn-eyebrow">A LITTLE MORE YOU, IN EVERY BOX</span>
        <h2>
          Your hamper, <em>your way.</em>
        </h2>
        <p>Make it personal. Make it memorable. Make it theirs — customised directly via WhatsApp.</p>
      </div>

      <div className="vn-builder-grid">
        <div>
          <div className="vn-builder-panel">
            <div className="flex items-start justify-between gap-3">
              <div className="vn-panel-heading">
                <span>01 / 03</span>
                <h3>Start with the feeling</h3>
              </div>
              <Gift className="w-6 h-6 text-[#bd925c] shrink-0" />
            </div>
            <p className="text-sm text-[#526054] mt-1">What are we celebrating?</p>

            <div className="vn-occasion-grid">
              {OCCASIONS.map((item) => {
                const selected = occasion === item
                return (
                  <button
                    key={item}
                    type="button"
                    className={selected ? 'selected' : ''}
                    onClick={() => setOccasion(item)}
                  >
                    <span>{item}</span>
                    {selected ? <Check className="w-4 h-4 shrink-0" /> : <Plus className="w-4 h-4 shrink-0" />}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="vn-builder-panel space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="vn-panel-heading">
                <span>02 / 03</span>
                <h3>Choose base, packaging &amp; quantity</h3>
              </div>
              <Gift className="w-6 h-6 text-[#bd925c] shrink-0" />
            </div>

            <div>
              <label htmlFor="builder-base" className="vn-field-label mb-2">
                PACKAGE OR COLLECTION TO CUSTOMISE
              </label>
              <select
                id="builder-base"
                value={selectedBase}
                onChange={(e) => setSelectedBase(e.target.value)}
                className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm font-semibold text-[#103f29]"
              >
                {BASE_CHOICES.map((choice) => (
                  <option key={choice} value={choice}>
                    {choice}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="builder-packaging" className="vn-field-label mb-2">
                  PREFERRED PACKAGING
                </label>
                <select
                  id="builder-packaging"
                  value={packaging}
                  onChange={(e) => setPackaging(e.target.value)}
                  className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm font-semibold text-[#103f29]"
                >
                  {CUSTOM_PACKAGING_OPTIONS.map((pkg) => (
                    <option key={pkg} value={pkg}>
                      {pkg}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="builder-qty" className="vn-field-label mb-2">
                  QUANTITY (10+ FOR BRANDING)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {[1, 10, 30, 50].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantity(preset)}
                      className={`rounded-lg px-3 py-2 text-xs font-bold border cursor-pointer tabular-nums ${
                        quantity === preset
                          ? 'bg-[#103f29] border-[#103f29] text-white'
                          : 'bg-[#fbf9f4] border-[#e8e1d5] text-[#103f29]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                  <input
                    id="builder-qty"
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-2.5 py-2 text-center text-sm font-bold text-[#103f29] tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="builder-notes" className="vn-field-label mb-2">
                03 / 03 &nbsp; YOUR PERSONAL MESSAGE &amp; CUSTOM REQUESTS
              </label>
              <textarea
                id="builder-notes"
                rows={4}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="Write a personal card message, or list products, ribbon colours, and custom logo details..."
                className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] p-3.5 text-sm text-[#103f29] focus:border-[#bd925c] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <aside className="vn-builder-summary">
          <span className="vn-eyebrow">YOUR VINORO CREATION</span>
          <h3>
            One thoughtful
            <br />
            <em>gift, made yours.</em>
          </h3>
          <p className="text-sm text-[#e2e9df] leading-relaxed mb-5">
            Your hamper, your way — exact pricing and customisations are confirmed directly with our studio on WhatsApp.
          </p>

          <div className="vn-summary-row">
            <span>Occasion</span>
            <b>{occasion}</b>
          </div>
          <div className="vn-summary-row">
            <span>Packaging</span>
            <b className="text-right max-w-[190px] truncate">{packaging}</b>
          </div>
          <div className="vn-summary-row">
            <span>Order volume</span>
            <b>Total ({quantity} {quantity === 1 ? 'hamper' : 'hampers'})</b>
          </div>
          <div className="vn-summary-row">
            <span>Personal note</span>
            <b>{customNotes.trim() ? 'Added' : 'Optional'}</b>
          </div>

          <ul className="my-5 space-y-2 text-xs text-[#e2e9df]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#d8b77d] shrink-0 mt-0.5" />
              <span>{DISPATCH_NOTE}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#d8b77d] shrink-0 mt-0.5" />
              <span>{PAYMENT_TERMS_NOTE}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#d8b77d] shrink-0 mt-0.5" />
              <span>{DELIVERY_CHARGE_NOTE}</span>
            </li>
          </ul>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vn-btn vn-btn-gold w-full"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Customise on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <small className="block text-center mt-3 text-xs text-[#d4dfd1]">
            Direct studio WhatsApp: +91 97905 78153 · Customisation extra from 10+ pieces
          </small>
        </aside>
      </div>
    </section>
  )
}
