'use client'

import { useMemo, useState } from 'react'
import { Check, Loader2, PackageCheck, Plus, Sparkles } from 'lucide-react'
import {
  CUSTOM_BUILDER_ITEMS,
  CUSTOM_PACKAGING_OPTIONS,
  type CustomBuilderItem,
} from '@/data/hampers'
import { WhatsAppIcon } from './Header'
import type { BagLineItem, SubmissionResult } from './types'

interface CustomHamperBuilderProps {
  onAddCustomToBag: (item: BagLineItem) => void
}

const ITEM_CATEGORIES: CustomBuilderItem['category'][] = [
  'Gourmet & Nutrition',
  'Botanical Skincare',
  'Eco & Bamboo Utility',
  'Stationery & Ritual',
]

export function CustomHamperBuilder({ onAddCustomToBag }: CustomHamperBuilderProps) {
  const [packagingId, setPackagingId] = useState(CUSTOM_PACKAGING_OPTIONS[0].id)
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([
    'millet-laddoo',
    'pure-honey',
    'scented-candle',
    'bamboo-diary',
  ])
  const [activeCategory, setActiveCategory] = useState<CustomBuilderItem['category']>('Gourmet & Nutrition')
  const [quantity, setQuantity] = useState(10)
  const [giftNote, setGiftNote] = useState('')
  const [branding, setBranding] = useState(true)

  // Direct submission contact fields
  const [showDirectForm, setShowDirectForm] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('Chennai')
  const [submitting, setSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const selectedPackaging =
    CUSTOM_PACKAGING_OPTIONS.find((p) => p.id === packagingId) || CUSTOM_PACKAGING_OPTIONS[0]

  const selectedItems = useMemo(
    () => CUSTOM_BUILDER_ITEMS.filter((i) => selectedItemIds.includes(i.id)),
    [selectedItemIds]
  )

  const perHamperEstimate =
    selectedPackaging.price + selectedItems.reduce((sum, item) => sum + item.price, 0)
  const totalEstimate = perHamperEstimate * quantity

  function toggleItem(id: string) {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  function handleAddToBag() {
    if (selectedItems.length === 0) return
    onAddCustomToBag({
      key: `custom-${Date.now()}`,
      kind: 'custom',
      name: `Custom Build (${selectedItems.length} items)`,
      image: '/images/royal-tamil.jpg',
      unitPrice: perHamperEstimate,
      quantity,
      packaging: selectedPackaging.name,
      customItems: selectedItems.map((i) => i.name),
      giftNote: giftNote.trim() || undefined,
      brandingRequested: branding && quantity >= 10,
    })
  }

  async function handleDirectSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (selectedItems.length === 0) {
      setSubmitError('Please select at least 2 items for your custom hamper.')
      return
    }
    setSubmitting(true)
    setSubmitError(null)

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'custom_build',
          name,
          phone,
          email,
          city,
          packaging: selectedPackaging.name,
          items: selectedItems.map((i) => i.name),
          quantity,
          perHamperEstimate,
          estimatedTotal: totalEstimate,
          giftNote,
          branding: branding && quantity >= 10,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed')
      setSubmitResult(data)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit custom build.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="build-your-own"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fdfcf8]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d] mb-2">
              The Gift Studio Experience · Interactive Configurator
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f3a20] tracking-tight">
              Your hamper. <em className="italic font-normal text-[#c18c5d]">Your way.</em>
            </h2>
          </div>
          <p className="text-sm text-[#5d635a] max-w-md leading-relaxed">
            Pair any eco-conscious packaging base with small-batch Tamil Nadu delicacies, skincare, and bamboo keepsakes. Includes a personalised handwritten card.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Configurator Steps */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Choose Packaging */}
            <div className="rounded-3xl border border-[#ded5c6] bg-[#f3ede3]/55 p-5 sm:p-7">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl font-semibold text-[#0f3a20]">
                  <span className="font-editorial italic text-[#c18c5d] mr-2">01</span>
                  Choose your presentation base
                </h3>
                <span className="text-xs text-[#5d635a]">Includes ribbon &amp; name tag</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {CUSTOM_PACKAGING_OPTIONS.map((pkg) => {
                  const active = pkg.id === packagingId
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setPackagingId(pkg.id)}
                      className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                        active
                          ? 'bg-[#0f3a20] border-[#0f3a20] text-[#fdfcf8] shadow-md'
                          : 'bg-[#fdfcf8] border-[#ded5c6] text-[#1e241e] hover:border-[#c18c5d]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                            active ? 'text-[#e7c97c]' : 'text-[#c18c5d]'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                        <span className="font-bold text-sm tabular-nums">₹{pkg.price}</span>
                      </div>
                      <p className="font-display text-lg font-semibold mt-1">{pkg.name}</p>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          active ? 'text-[#fdfcf8]/80' : 'text-[#5d635a]'
                        }`}
                      >
                        {pkg.description}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Select Items */}
            <div className="rounded-3xl border border-[#ded5c6] bg-[#f3ede3]/55 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-display text-2xl font-semibold text-[#0f3a20]">
                  <span className="font-editorial italic text-[#c18c5d] mr-2">02</span>
                  Curate what goes inside
                </h3>
                <span className="text-xs font-semibold text-[#0f3a20] tabular-nums">
                  {selectedItems.length} items selected
                </span>
              </div>

              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-5">
                {ITEM_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-[#0f3a20] text-white'
                        : 'bg-[#fdfcf8] border border-[#ded5c6] text-[#0f3a20] hover:border-[#c18c5d]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {CUSTOM_BUILDER_ITEMS.filter((i) => i.category === activeCategory).map((item) => {
                  const selected = selectedItemIds.includes(item.id)
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                        selected
                          ? 'bg-[#fdfcf8] border-[#0f3a20] ring-1 ring-[#0f3a20]'
                          : 'bg-[#fdfcf8]/85 border-[#ded5c6] hover:border-[#c18c5d]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0f3a20] truncate">{item.name}</p>
                        <p className="text-[11px] text-[#5d635a] mt-0.5">
                          {item.impactNote} · <strong className="text-[#0f3a20] tabular-nums">₹{item.price}</strong>
                        </p>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition ${
                          selected
                            ? 'bg-[#0f3a20] text-[#e7c97c]'
                            : 'bg-[#f3ede3] text-[#0f3a20]'
                        }`}
                      >
                        {selected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 3: Card Message & Branding */}
            <div className="rounded-3xl border border-[#ded5c6] bg-[#f3ede3]/55 p-5 sm:p-7">
              <h3 className="font-display text-2xl font-semibold text-[#0f3a20] mb-4">
                <span className="font-editorial italic text-[#c18c5d] mr-2">03</span>
                Personalise card &amp; branding
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="custom-card-note"
                    className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] mb-1.5"
                  >
                    Handwritten Card / Ribbon Color Request
                  </label>
                  <textarea
                    id="custom-card-note"
                    rows={3}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write your recipient card message, occasion theme, or preferred ribbon shade..."
                    className="w-full rounded-2xl border border-[#ded5c6] bg-[#fdfcf8] p-3 text-xs text-[#1e241e] focus:border-[#c18c5d] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-[#fdfcf8] border border-[#ded5c6] p-4">
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={branding}
                        onChange={(e) => setBranding(e.target.checked)}
                        className="mt-1 accent-[#0f3a20]"
                      />
                      <div>
                        <span className="text-xs font-semibold text-[#0f3a20] block">
                          Add Custom Company Logo / Event Monogram
                        </span>
                        <span className="text-[11px] text-[#5d635a] block mt-0.5">
                          Complimentary tag customization &amp; volume pricing on 10+ hampers.
                        </span>
                      </div>
                    </label>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#ece4d8] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0f3a20]">Order Quantity</span>
                    <div className="flex items-center gap-1.5">
                      {[1, 10, 30, 50].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setQuantity(preset)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border cursor-pointer tabular-nums ${
                            quantity === preset
                              ? 'bg-[#0f3a20] border-[#0f3a20] text-white'
                              : 'border-[#ded5c6] text-[#0f3a20]'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                      <input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                        aria-label="Custom hamper quantity"
                        className="w-14 rounded-full border border-[#ded5c6] px-2 py-1 text-center text-xs font-bold text-[#0f3a20] tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Live Summary Box */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-[#0f3a20] text-[#fdfcf8] p-6 sm:p-7 shadow-xl">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e7c97c] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Your Bespoke Build</span>
            </div>
            <h3 className="font-display text-2xl font-semibold">Custom Hamper Blueprint</h3>

            <div className="mt-5 pt-4 border-t border-white/15 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-white/75">{selectedPackaging.name}</span>
                <span className="font-semibold tabular-nums">₹{selectedPackaging.price}</span>
              </div>

              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                {selectedItems.length === 0 ? (
                  <p className="text-white/60 italic">Select items from step 02 to build your box.</p>
                ) : (
                  selectedItems.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="text-white/90 truncate">{item.name}</span>
                      <span className="text-[#e7c97c] tabular-nums shrink-0">₹{item.price}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/15 space-y-1.5">
              <div className="flex justify-between text-xs text-white/80">
                <span>Estimated per hamper</span>
                <span className="font-semibold text-white tabular-nums">
                  ₹{perHamperEstimate.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-white/80">Total ({quantity} hampers)</span>
                <span className="font-display text-3xl font-semibold text-[#e7c97c] tabular-nums">
                  ₹{totalEstimate.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[11px] text-white/70 pt-1">
                {quantity >= 30
                  ? '✓ Eligible for Pan-India bulk delivery & volume pricing'
                  : quantity >= 10
                  ? '✓ Eligible for custom logo branding & Chennai delivery'
                  : 'Chennai doorstep delivery · Add 10+ for custom logo branding'}
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleAddToBag}
                disabled={selectedItems.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#c6a34b] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0f3a20] hover:bg-[#d5b45f] disabled:opacity-45 transition cursor-pointer"
              >
                <PackageCheck className="w-4 h-4" />
                Add Custom Build to Bag
              </button>

              <button
                type="button"
                onClick={() => setShowDirectForm((prev) => !prev)}
                className="w-full rounded-full border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white/10 transition cursor-pointer"
              >
                {showDirectForm ? 'Hide Instant Quote Form' : 'Submit Custom Build Directly'}
              </button>
            </div>

            {showDirectForm && (
              <form onSubmit={handleDirectSubmit} className="mt-5 pt-5 border-t border-white/15 space-y-2.5">
                {submitResult ? (
                  <div className="rounded-2xl bg-white/10 p-4 text-xs space-y-2">
                    <p className="font-semibold text-[#e7c97c]">
                      Saved! Reference: {submitResult.referenceId}
                    </p>
                    <p className="text-white/85">{submitResult.message}</p>
                    <a
                      href={submitResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#e7c97c] text-[#0f3a20] px-4 py-2 font-bold uppercase tracking-[0.1em]"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      Send Build on WhatsApp
                    </a>
                  </div>
                ) : (
                  <>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                    />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Phone Number *"
                      className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                      />
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Delivery City"
                        className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                      />
                    </div>
                    {submitError && <p className="text-xs text-red-200">{submitError}</p>}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0f3a20] py-2.5 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
                    >
                      {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      Request Custom Build Quote
                    </button>
                  </>
                )}
              </form>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
