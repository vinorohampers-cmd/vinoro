'use client'

import { useState } from 'react'
import { ArrowRight, Check, CheckCircle2, Globe2, Loader2 } from 'lucide-react'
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
    <section id="corporate" className="vn-corporate-section">
      <div className="vn-corporate-layout vn-section-wrap">
        {/* Left Copy + Commercial Volume Estimator */}
        <div className="vn-corporate-copy space-y-6">
          <div>
            <span className="vn-eyebrow">A THOUGHTFUL WAY TO SAY THANK YOU</span>
            <h2>
              Purposeful gifting.
              <br />
              <em>Exceptional connections.</em>
            </h2>
            <p className="mt-4">
              Make your brand part of someone&apos;s favourite moment. Thoughtfully curated corporate hampers for teams, clients and the people who make your business what it is.
            </p>
          </div>

          <div className="vn-benefits">
            <span>
              <Check className="w-4 h-4 text-[#bd925c]" /> Custom branding (10+ MOQ)
            </span>
            <span>
              <Check className="w-4 h-4 text-[#bd925c]" /> Pan-India bulk delivery (30+)
            </span>
            <span>
              <Check className="w-4 h-4 text-[#bd925c]" /> {DISPATCH_NOTE}
            </span>
            <span>
              <Check className="w-4 h-4 text-[#bd925c]" /> Curated to your budget
            </span>
          </div>

          <div className="vn-bulk-note">
            <b>10–1000+</b>
            <span className="text-sm text-[#526054] leading-relaxed">
              One meaningful gift or a thousand. Custom branding from 10 hampers; Pan-India bulk delivery from 30 hampers.
            </span>
          </div>

          {/* Interactive Budget Estimator */}
          <div className="rounded-xl bg-[#fffdf8] border border-[#e8e1d5] p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#103f29]">
              <span>Live Volume &amp; Logistics Estimator</span>
              <span className="text-[#89653e] tabular-nums">{quantity} hampers</span>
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

            <div>
              <label htmlFor="corp-tier" className="block text-xs font-bold text-[#103f29] mb-1">
                Base Hamper Tier
              </label>
              <select
                id="corp-tier"
                value={selectedTierId}
                onChange={(e) => setSelectedTierId(e.target.value)}
                className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3 py-2 text-sm font-semibold text-[#103f29]"
              >
                {hampers.map((h) => (
                  <option key={h.id} value={h.id}>
                    #{h.number} {h.name} — {h.priceDisplay}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 text-sm text-[#344b39] cursor-pointer">
              <input
                type="checkbox"
                checked={branding}
                onChange={(e) => setBranding(e.target.checked)}
                className="accent-[#103f29]"
              />
              <span>Include custom company logo sleeve / ribbon / message card</span>
            </label>

            <div className="rounded-lg bg-[#103f29] text-white p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#e2c58e] block">
                  Estimated Base Value
                </span>
                <b className="font-display text-2xl sm:text-3xl tabular-nums">
                  ₹{estimatedOrderValue.toLocaleString('en-IN')}
                </b>
              </div>
              <div className="text-xs text-[#e2e9df] space-y-1">
                <div className="flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-[#e2c58e]" />
                  <span>{panIndiaUnlocked ? 'Pan-India bulk eligible (30+)' : 'Chennai local · 30+ for Pan-India'}</span>
                </div>
                <div className="text-[11px] text-white/75">{PAYMENT_TERMS_NOTE}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form: Live Google Sheets Webhook + WhatsApp */}
        <div className="vn-corporate-form">
          <span className="vn-eyebrow">LET&apos;S CREATE SOMETHING MEANINGFUL</span>
          <h3>
            Corporate hamper
            <br />
            enquiry
          </h3>

          {result ? (
            <div className="rounded-xl bg-[#f0ebdf] border border-[#bd925c]/40 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#103f29] text-[#d8b77d] px-3 py-1 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Enquiry Logged · {result.referenceId}</span>
              </div>
              <h4 className="font-display text-2xl font-semibold text-[#103f29]">
                Thank you, {name}.
              </h4>
              <p className="text-sm text-[#4f5c50]">{result.message}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vn-btn vn-btn-dark"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Continue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="vn-btn vn-btn-outline"
                >
                  Send another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="vn-form-row">
                <div>
                  <label htmlFor="corp-name" className="block text-xs font-bold text-[#103f29] mb-1">
                    Your name *
                  </label>
                  <input
                    id="corp-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#bd925c] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="corp-phone" className="block text-xs font-bold text-[#103f29] mb-1">
                    Mobile number *
                  </label>
                  <input
                    id="corp-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#bd925c] focus:outline-none"
                  />
                </div>
              </div>

              <div className="vn-form-row">
                <div>
                  <label htmlFor="corp-email" className="block text-xs font-bold text-[#103f29] mb-1">
                    Work email *
                  </label>
                  <input
                    id="corp-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#bd925c] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="corp-company" className="block text-xs font-bold text-[#103f29] mb-1">
                    Company name
                  </label>
                  <input
                    id="corp-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your organisation"
                    className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#bd925c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="corp-address" className="block text-xs font-bold text-[#103f29] mb-1">
                  Delivery address (Street, Area, City &amp; Pincode) *
                </label>
                <textarea
                  id="corp-address"
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full office or delivery address, city & pincode"
                  className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] p-3 text-sm focus:border-[#bd925c] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-date" className="block text-xs font-bold text-[#103f29] mb-1">
                  Target event / dispatch date
                </label>
                <input
                  id="corp-date"
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3.5 py-2.5 text-sm focus:border-[#bd925c] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-notes" className="block text-xs font-bold text-[#103f29] mb-1">
                  Tell us a little more
                </label>
                <textarea
                  id="corp-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Occasion, branding preferences, item swaps..."
                  className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] p-3 text-sm focus:border-[#bd925c] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="vn-btn vn-btn-dark flex-1"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Send your enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Vinoro Hampers! Corporate enquiry: ${quantity}x "${selectedHamper.name}" (${selectedHamper.priceDisplay}).${
                      branding ? ' Custom branding needed.' : ''
                    }`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vn-btn vn-btn-outline"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <small className="block text-xs text-[#596458] pt-1">
                {DELIVERY_CHARGE_NOTE} Your enquiry is logged to vinorohampers@gmail.com.
              </small>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
