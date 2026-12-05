'use client'

import { useMemo, useState } from 'react'
import { AlertCircle, Check, Loader2, PackageCheck, Plus, Sparkles } from 'lucide-react'
import {
  ALLERGEN_NOTE,
  CUSTOM_BUILDER_ITEMS,
  CUSTOM_PACKAGING_OPTIONS,
  DELIVERY_CHARGE_NOTE,
  DISPATCH_NOTE,
  PAYMENT_TERMS_NOTE,
  TARGET_BUDGET_TIERS,
  type CustomBuilderItem,
} from '@/data/hampers'
import { WhatsAppIcon } from './Header'
import type { BagLineItem, SubmissionResult } from './types'

interface CustomHamperBuilderProps {
  onAddCustomToBag: (item: BagLineItem) => void
}

const ITEM_CATEGORIES: CustomBuilderItem['category'][] = [
  'Gourmet & Nutrition',
  'Botanical Skincare & Care',
  'Eco & Bamboo Utility',
  'Stationery & Ritual',
]

export function CustomHamperBuilder({ onAddCustomToBag }: CustomHamperBuilderProps) {
  const [packagingId, setPackagingId] = useState(CUSTOM_PACKAGING_OPTIONS[1].id)
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([
    'millet-laddoo',
    'pure-honey',
    'scented-candle',
    'bamboo-diary',
    'handwritten-card',
  ])
  const [activeCategory, setActiveCategory] = useState<CustomBuilderItem['category']>('Gourmet & Nutrition')
  const [quantity, setQuantity] = useState(10)
  const [targetBudget, setTargetBudget] = useState(TARGET_BUDGET_TIERS[1])
  const [giftNote, setGiftNote] = useState('')
  const [branding, setBranding] = useState(true)

  // Direct RFQ contact fields
  const [showDirectForm, setShowDirectForm] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const selectedPackaging =
    CUSTOM_PACKAGING_OPTIONS.find((p) => p.id === packagingId) || CUSTOM_PACKAGING_OPTIONS[0]

  const selectedItems = useMemo(
    () => CUSTOM_BUILDER_ITEMS.filter((i) => selectedItemIds.includes(i.id)),
    [selectedItemIds]
  )

  const hasFoodItems = selectedItems.some((item) => item.isFood)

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
      unitPrice: 0,
      quantity,
      packaging: selectedPackaging.name,
      customItems: selectedItems.map((i) => i.name),
      targetBudget,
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
          address,
          packaging: selectedPackaging.name,
          items: selectedItems.map((i) => i.name),
          quantity,
          perHamperEstimate: 0,
          estimatedTotal: 0,
          giftNote: [`Target budget: ${targetBudget}`, giftNote].filter(Boolean).join(' | '),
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
              Custom Curation · Your Products, Packaging &amp; Budget
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f3a20] tracking-tight">
              Your hamper. <em className="italic font-normal text-[#c18c5d]">Your way.</em>
            </h2>
          </div>
          <p className="text-sm text-[#5d635a] max-w-md leading-relaxed">
            Choose your original Vinoro basket or pouch, pick the exact items you want inside, set your target budget per hamper, and we confirm exact pricing in your quote within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Configurator Steps */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Choose Packaging */}
            <div className="rounded-3xl border border-[#ded5c6] bg-[#f3ede3]/55 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-2xl font-semibold text-[#0f3a20]">
                  <span className="font-editorial italic text-[#c18c5d] mr-2">01</span>
                  Choose your original packaging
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
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          active ? 'text-[#e7c97c]' : 'text-[#c18c5d]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <p className="font-display text-base sm:text-lg font-semibold mt-1 leading-snug">
                        {pkg.name}
                      </p>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed ${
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
                  Choose original items inside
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
                        <p className="text-[11px] text-[#5d635a] mt-0.5">{item.note}</p>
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

              {hasFoodItems && (
                <p className="mt-4 flex items-center gap-2 rounded-xl bg-[#fdfcf8] border border-[#e2dacd] px-3.5 py-2.5 text-xs text-[#5d635a]">
                  <AlertCircle className="w-4 h-4 text-[#c18c5d] shrink-0" />
                  <span>{ALLERGEN_NOTE}</span>
                </p>
              )}
            </div>

            {/* Step 3: Target Budget, Card Message & Quantity */}
            <div className="rounded-3xl border border-[#ded5c6] bg-[#f3ede3]/55 p-5 sm:p-7 space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#0f3a20]">
                <span className="font-editorial italic text-[#c18c5d] mr-2">03</span>
                Budget, personalisation &amp; quantity
              </h3>

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] mb-2">
                  Target Budget Per Hamper (Confirmed in Quote)
                </span>
                <div className="flex flex-wrap gap-2">
                  {TARGET_BUDGET_TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setTargetBudget(tier)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                        targetBudget === tier
                          ? 'bg-[#0f3a20] border-[#0f3a20] text-white'
                          : 'bg-[#fdfcf8] border-[#ded5c6] text-[#0f3a20] hover:border-[#c18c5d]'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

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
                        Available from 10 hampers. Branded orders dispatch in 6–7 working days.
                      </span>
                    </div>
                  </label>

                  <div className="mt-3 pt-3 border-t border-[#ece4d8] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0f3a20]">Order Quantity</span>
                    <div className="flex items-center gap-1.5">
                      {[1, 10, 30, 50].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setQuantity(preset)}
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold border cursor-pointer tabular-nums ${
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
                        className="w-16 rounded-full border border-[#ded5c6] px-2 py-1 text-center text-xs font-bold text-[#0f3a20] tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Clear, Large-Format Summary Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-[#0f3a20] text-[#fdfcf8] p-6 sm:p-8 shadow-xl space-y-5">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e7c97c] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Your Bespoke Build</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                Custom Hamper Blueprint
              </h3>
            </div>

            {/* Packaging & Selected Items */}
            <div className="pt-4 border-t border-white/15 space-y-3 text-sm">
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#e7c97c] block mb-1">
                  Packaging
                </span>
                <p className="text-white/95 font-medium">{selectedPackaging.name}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#e7c97c] block mb-1.5">
                  Selected Items ({selectedItems.length})
                </span>
                <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1 text-xs sm:text-sm">
                  {selectedItems.length === 0 ? (
                    <p className="text-white/60 italic">Select items from step 02 to build your hamper.</p>
                  ) : (
                    selectedItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 text-white/90">
                        <Check className="w-3.5 h-3.5 text-[#e7c97c] shrink-0" />
                        <span>{item.name}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Large Quantity & Quote Highlight (Addresses Screenshot Feedback) */}
            <div className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs sm:text-sm uppercase tracking-[0.12em] text-white/80 font-semibold">
                  Order Quantity
                </span>
                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#e7c97c] tabular-nums">
                  {quantity} Hampers
                </span>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2 border-t border-white/15">
                <span className="text-xs sm:text-sm text-white/80">Target Budget / Hamper</span>
                <span className="text-base sm:text-lg font-bold text-white">{targetBudget}</span>
              </div>

              <p className="text-xs sm:text-sm text-[#e7c97c] font-semibold pt-1">
                {quantity >= 30
                  ? '✓ Eligible for custom branding & Pan-India bulk delivery'
                  : quantity >= 10
                  ? '✓ Eligible for custom logo branding & bulk pricing (Chennai delivery)'
                  : 'Chennai doorstep delivery · Choose 10+ hampers for custom logo branding'}
              </p>

              <p className="text-xs text-white/80 leading-relaxed pt-1">
                Exact per-hamper &amp; distance-based delivery charges are confirmed in your quote within 24 hours.
              </p>
            </div>

            {/* Dispatch, Payment & Allergen Summary */}
            <div className="text-xs text-white/75 space-y-1 leading-relaxed">
              <p>{DISPATCH_NOTE}</p>
              <p>{PAYMENT_TERMS_NOTE}</p>
              <p>{DELIVERY_CHARGE_NOTE}</p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleAddToBag}
                disabled={selectedItems.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#c6a34b] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0f3a20] hover:bg-[#d5b45f] disabled:opacity-45 transition cursor-pointer"
              >
                <PackageCheck className="w-4 h-4" />
                Add Custom Build to Quote Bag
              </button>

              <button
                type="button"
                onClick={() => setShowDirectForm((prev) => !prev)}
                className="w-full rounded-full border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white/10 transition cursor-pointer"
              >
                {showDirectForm ? 'Hide Instant Quote Form' : 'Request Custom Quote Directly'}
              </button>
            </div>

            {showDirectForm && (
              <form onSubmit={handleDirectSubmit} className="pt-5 border-t border-white/15 space-y-2.5">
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
                      placeholder="Full Name *"
                      className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                    />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile Number *"
                      className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                    />
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                    />
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Full Delivery Address (Street, City, Pincode) *"
                      className="w-full rounded-xl bg-white/10 border border-white/20 p-2.5 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7c97c]"
                    />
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
