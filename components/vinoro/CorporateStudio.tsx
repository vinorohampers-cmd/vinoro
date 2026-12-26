'use client'

import { useState } from 'react'
import { Building2, CheckCircle2, Globe2, Loader2, ShieldCheck } from 'lucide-react'
import {
  buildWhatsAppUrl,
  DELIVERY_CHARGE_NOTE,
  DISPATCH_NOTE,
  hampers,
  PAYMENT_TERMS_NOTE,
} from '@/data/hampers'
import { WhatsAppIcon } from './Header'
import type { SubmissionResult } from './types'

export function CorporateStudio() {
  const [quantity, setQuantity] = useState(30)
  const [selectedTierId, setSelectedTierId] = useState('desk-darling')
  const [branding, setBranding] = useState(true)

  const [company, setCompany] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [targetDate, setTargetDate] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<SubmissionResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const selectedHamper = hampers.find((h) => h.id === selectedTierId) || hampers[3]
  const estimatedOrderValue = selectedHamper.price * quantity
  const panIndiaUnlocked = quantity >= 30
  const customBrandingUnlocked = quantity >= 10

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'corporate_quote',
          company,
          name,
          phone,
          email,
          quantity,
          tier: `${selectedHamper.name} (${selectedHamper.priceDisplay})`,
          budgetPerHamper: selectedHamper.price,
          estimatedTotal: estimatedOrderValue,
          branding,
          address,
          targetDate,
          notes,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Could not submit quote request.')
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="corporate"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f0ebdf]"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Purpose & Commercial Value Props + Live Estimator */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b17f4e] mb-2">
              Corporate &amp; Bulk Gifting Desk
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#103f29] tracking-tight leading-tight">
              Purposeful gifting at <em className="italic font-normal text-[#b17f4e]">enterprise scale.</em>
            </h2>
            <p className="text-sm sm:text-base text-[#74796d] leading-relaxed mt-4">
              Align your employee onboarding, Diwali gifting, conference delegate welcome kits, and VIP client appreciation with women-led Tamil Nadu artisans and zero-plastic craftsmanship.
            </p>
          </div>

          {/* Interactive Commercial Volume Estimator */}
          <div className="rounded-3xl bg-[#fffdf8] border border-[#e8e1d5] p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#103f29]">
                Interactive Budget &amp; Logistics Estimator
              </span>
              <span className="text-xs font-semibold text-[#b17f4e] tabular-nums">
                MOQ 10+
              </span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#103f29] mb-2">
                <span>Number of Hampers</span>
                <span className="tabular-nums text-sm">{quantity} hampers</span>
              </div>
              <input
                type="range"
                min={10}
                max={250}
                step={5}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                aria-label="Corporate hamper quantity"
                className="w-full accent-[#103f29] cursor-pointer"
              />
              <div className="flex justify-between gap-2 mt-2">
                {[10, 30, 50, 100, 200].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQuantity(preset)}
                    className={`flex-1 rounded-full py-1 text-[11px] font-semibold border transition cursor-pointer tabular-nums ${
                      quantity === preset
                        ? 'bg-[#103f29] border-[#103f29] text-white'
                        : 'border-[#e8e1d5] text-[#74796d] hover:border-[#103f29]'
                    }`}
                  >
                    {preset}+
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="corp-tier-select"
                className="block text-xs font-semibold text-[#103f29] mb-1.5"
              >
                Select Base Hamper Tier
              </label>
              <select
                id="corp-tier-select"
                value={selectedTierId}
                onChange={(e) => setSelectedTierId(e.target.value)}
                className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm font-medium text-[#103f29]"
              >
                {hampers.map((h) => (
                  <option key={h.id} value={h.id}>
                    #{h.number} {h.name} — {h.priceDisplay} ({h.tier})
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-[#103f29] cursor-pointer">
              <input
                type="checkbox"
                checked={branding}
                onChange={(e) => setBranding(e.target.checked)}
                className="accent-[#103f29]"
              />
              <span>Include custom company logo sleeve / ribbon / message card</span>
            </label>

            <div className="rounded-2xl bg-[#103f29] text-[#fffdf8] p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#d8b77d] block">
                  Estimated Order Value
                </span>
                <span className="font-display text-2xl sm:text-3xl font-semibold tabular-nums">
                  ₹{estimatedOrderValue.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-white/75 block mt-0.5">
                  Volume pricing finalised on quote within 24 hours
                </span>
              </div>
              <div className="space-y-1 text-[11px]">
                <span className="flex items-center gap-1.5 text-[#d8b77d]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {customBrandingUnlocked ? 'Logo Branding Included' : '10+ MOQ for Branding'}
                </span>
                <span className="flex items-center gap-1.5 text-white/90">
                  <Globe2 className="w-3.5 h-3.5 text-[#d8b77d]" />
                  {panIndiaUnlocked
                    ? 'Pan-India Bulk Delivery Unlocked'
                    : 'Chennai Local · 30+ for Pan-India'}
                </span>
              </div>
            </div>
          </div>

          {/* 3 Commercial B2B Assurances */}
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-2xl bg-[#fffdf8] border border-[#e8e1d5] p-4">
              <Building2 className="w-4 h-4 text-[#b17f4e] mb-2" />
              <strong className="block text-[#103f29]">Custom Branding</strong>
              <span className="text-[#74796d]">Logo sleeves, custom ribbons &amp; personalised inserts (10+ MOQ).</span>
            </div>
            <div className="rounded-2xl bg-[#fffdf8] border border-[#e8e1d5] p-4">
              <ShieldCheck className="w-4 h-4 text-[#b17f4e] mb-2" />
              <strong className="block text-[#103f29]">Clear Payment Terms</strong>
              <span className="text-[#74796d]">{PAYMENT_TERMS_NOTE}.</span>
            </div>
            <div className="rounded-2xl bg-[#fffdf8] border border-[#e8e1d5] p-4">
              <Globe2 className="w-4 h-4 text-[#b17f4e] mb-2" />
              <strong className="block text-[#103f29]">4–5 / 6–7 Day Dispatch</strong>
              <span className="text-[#74796d]">{DISPATCH_NOTE}. {DELIVERY_CHARGE_NOTE}</span>
            </div>
          </div>
        </div>

        {/* Right: Commercial Quote Form synced to Google Sheets */}
        <div className="lg:col-span-6 rounded-[2rem] bg-[#fffdf8] border border-[#e8e1d5] p-6 sm:p-8 shadow-lg">
          <div className="mb-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b17f4e]">
              24-Hour Turnaround Guarantee
            </span>
            <h3 className="font-display text-3xl font-semibold text-[#103f29] mt-1">
              Request a Corporate / Bulk Proposal
            </h3>
            <p className="text-xs text-[#74796d] mt-1.5">
              Your inquiry is logged directly with our Chennai studio desk and founder Indumathi P.
            </p>
          </div>

          {result ? (
            <div className="rounded-2xl bg-[#f0ebdf] border border-[#b17f4e]/40 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#103f29] text-[#d8b77d] px-3 py-1 text-[11px] font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Proposal Request Logged · {result.referenceId}</span>
              </div>
              <h4 className="font-display text-2xl font-semibold text-[#103f29]">
                Thank you, {name}.
              </h4>
              <p className="text-sm text-[#53604f] leading-relaxed">{result.message}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#103f29] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#d8b77d]" />
                  Fast-Track on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="rounded-full border border-[#103f29] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#103f29] cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="corp-name" className="block text-xs font-semibold text-[#103f29] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="corp-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#b17f4e] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="corp-phone" className="block text-xs font-semibold text-[#103f29] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    id="corp-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#b17f4e] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="corp-email" className="block text-xs font-semibold text-[#103f29] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="corp-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#b17f4e] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="corp-company" className="block text-xs font-semibold text-[#103f29] mb-1">
                    Company / Organisation
                  </label>
                  <input
                    id="corp-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company or organisation (optional)"
                    className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#b17f4e] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="corp-address" className="block text-xs font-semibold text-[#103f29] mb-1">
                  Delivery Address (Street, Area, City &amp; Pincode) *
                </label>
                <textarea
                  id="corp-address"
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full office or delivery address, city & pincode"
                  className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] p-3 text-sm focus:border-[#b17f4e] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-date" className="block text-xs font-semibold text-[#103f29] mb-1">
                  Target Event / Dispatch Date
                </label>
                <input
                  id="corp-date"
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#b17f4e] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-notes" className="block text-xs font-semibold text-[#103f29] mb-1">
                  Occasion, Branding &amp; Customisation Notes
                </label>
                <textarea
                  id="corp-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share recipient profile, logo placement preferences, or items you want swapped..."
                  className="w-full rounded-xl border border-[#e8e1d5] bg-[#fffdf8] p-3 text-sm focus:border-[#b17f4e] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#103f29] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#fffdf8] hover:bg-[#205c3b] transition cursor-pointer disabled:opacity-60"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Get Proposal ({quantity} × {selectedHamper.name})</span>
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Vinoro Hampers! Corporate/Bulk customisation enquiry: ${quantity}x "${selectedHamper.name}" (${selectedHamper.priceDisplay}).${
                      branding ? ' Custom logo branding requested.' : ''
                    }${notes ? ` Notes: ${notes}` : ''}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#103f29] px-5 py-4 text-xs font-semibold uppercase tracking-[0.11em] text-[#103f29] hover:bg-[#f0ebdf] transition"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Customise on WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
