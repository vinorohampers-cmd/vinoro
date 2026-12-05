'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react'
import { DELIVERY_CHARGE_NOTE, DISPATCH_NOTE, PAYMENT_TERMS_NOTE } from '@/data/hampers'
import { WhatsAppIcon } from './Header'
import type { BagLineItem, SubmissionResult } from './types'

interface QuoteBagDrawerProps {
  open: boolean
  items: BagLineItem[]
  onClose: () => void
  onUpdateQty: (key: string, quantity: number) => void
  onRemoveItem: (key: string) => void
  onClearBag: () => void
}

export function QuoteBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: QuoteBagDrawerProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [company, setCompany] = useState('')
  const [purpose, setPurpose] = useState('')
  const [giftNote, setGiftNote] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<SubmissionResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const totalHampers = items.reduce((sum, i) => sum + i.quantity, 0)
  const hasCustomQuoteItem = items.some((i) => i.unitPrice === 0)
  const estimatedSubtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
  const panIndiaUnlocked = totalHampers >= 30
  const brandingUnlocked = totalHampers >= 10
  const remainingForPanIndia = Math.max(0, 30 - totalHampers)

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault()
    if (items.length === 0) return
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'order_inquiry',
          inquiryMode: totalHampers >= 10 ? 'Bulk Order / Quote' : 'Individual Gift Order',
          name,
          phone,
          email,
          address,
          company,
          purpose,
          totalQuantity: totalHampers,
          estimatedTotal: estimatedSubtotal,
          items: items.map((i) => ({
            name: i.name,
            qty: i.quantity,
            price: i.unitPrice,
            customItems: i.customItems,
            giftNote: i.giftNote,
          })),
          giftNote: [
            giftNote,
            ...items
              .filter((i) => i.giftNote)
              .map((i) => `${i.name}: ${i.giftNote}`),
          ]
            .filter(Boolean)
            .join(' | '),
          source: 'Quote Bag Drawer',
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Could not submit order request.')
      setResult(data)
      onClearBag()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit request.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0f3a20]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your Quote and Order Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#fdfcf8] h-full shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#f3ede3] border-b border-[#ded5c6]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0f3a20]" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0f3a20]">
                Your Quote &amp; Gift Bag
              </h2>
              <p className="text-[11px] text-[#5d635a] tabular-nums">
                {totalHampers} hamper{totalHampers === 1 ? '' : 's'} selected
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote bag"
            className="w-9 h-9 rounded-full border border-[#ded5c6] bg-[#fdfcf8] flex items-center justify-center text-[#0f3a20] hover:bg-[#e7dfd1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shipping & Bulk Eligibility Bar */}
        <div className="px-6 py-3 bg-[#0f3a20] text-[#fdfcf8] text-xs space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#e7c97c]" />
              {panIndiaUnlocked
                ? 'Pan-India Bulk Delivery Unlocked!'
                : `Chennai delivery ready · Add ${remainingForPanIndia} more for Pan-India bulk`}
            </span>
            {brandingUnlocked && (
              <span className="rounded-full bg-[#c6a34b] text-[#0f3a20] px-2 py-0.5 text-[10px] font-bold">
                Logo Branding Eligible
              </span>
            )}
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[#e7c97c] transition-all duration-300"
              style={{ width: `${Math.min(100, (totalHampers / 30) * 100)}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {result ? (
            <div className="rounded-3xl bg-[#f3ede3] border border-[#c18c5d]/40 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0f3a20] text-[#e7c97c] px-3 py-1 text-[11px] font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Order Request Recorded · {result.referenceId}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0f3a20]">
                Thank you for gifting with Vinoro.
              </h3>
              <p className="text-sm text-[#2c332c] leading-relaxed">{result.message}</p>
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0f3a20] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#e7c97c]" />
                  Confirm Instantly on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setResult(null)
                    onClose()
                  }}
                  className="rounded-full border border-[#0f3a20] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#f3ede3] flex items-center justify-center mx-auto text-[#c18c5d]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0f3a20]">
                  Your quote bag is empty
                </h3>
                <p className="text-xs text-[#5d635a] mt-1 max-w-xs mx-auto">
                  Explore our 12 signature hampers or compose a custom build to request an order or corporate quote.
                </p>
              </div>
              <a
                href="#collections"
                onClick={onClose}
                className="inline-block rounded-full bg-[#0f3a20] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white"
              >
                Explore Hampers
              </a>
            </div>
          ) : (
            <>
              {/* Line Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-2xl border border-[#e2dacd] bg-white p-3.5 flex gap-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#efe7da]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#0f3a20] leading-tight">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#787f74] hover:text-red-700 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#5d635a] truncate mt-0.5">{item.packaging}</p>
                      {item.customItems && (
                        <p className="text-[11px] text-[#264d33] mt-1 line-clamp-2">
                          Items: {item.customItems.join(', ')}
                        </p>
                      )}
                      {item.targetBudget && (
                        <p className="text-[11px] font-medium text-[#0f3a20] mt-0.5">
                          Target budget: {item.targetBudget} / hamper
                        </p>
                      )}
                      {item.giftNote && (
                        <p className="text-[11px] italic text-[#c18c5d] mt-1">
                          Note: &ldquo;{item.giftNote}&rdquo;
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-full border border-[#ded5c6] bg-[#f3ede3]/60">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, Math.max(1, item.quantity - 1))}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#0f3a20] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-[#0f3a20] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#0f3a20] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-display text-lg font-semibold text-[#0f3a20] tabular-nums">
                          {item.unitPrice > 0
                            ? `₹${(item.unitPrice * item.quantity).toLocaleString('en-IN')}`
                            : 'On Quote'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout / Quote Request Form */}
              <form onSubmit={handleCheckout} className="pt-4 border-t border-[#e2dacd] space-y-3">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#c18c5d]">
                    Order / Quote Details
                  </span>
                  <span className="font-display text-2xl font-semibold text-[#0f3a20] tabular-nums">
                    {hasCustomQuoteItem && estimatedSubtotal === 0
                      ? 'Confirmed in Quote'
                      : `₹${estimatedSubtotal.toLocaleString('en-IN')}${hasCustomQuoteItem ? ' + Custom' : ''}`}
                  </span>
                </div>

                <div className="rounded-xl bg-[#f3ede3]/80 border border-[#e2dacd] p-3 text-[11px] text-[#2c332c] space-y-1 leading-relaxed">
                  <p>{DELIVERY_CHARGE_NOTE}</p>
                  <p>{PAYMENT_TERMS_NOTE}.</p>
                  <p>{DISPATCH_NOTE}.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="bag-name" className="block text-[11px] font-semibold text-[#0f3a20] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="bag-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#ded5c6] px-3 py-2 text-xs focus:border-[#c18c5d] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bag-phone" className="block text-[11px] font-semibold text-[#0f3a20] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      id="bag-phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full rounded-xl border border-[#ded5c6] px-3 py-2 text-xs focus:border-[#c18c5d] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bag-email" className="block text-[11px] font-semibold text-[#0f3a20] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="bag-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full rounded-xl border border-[#ded5c6] px-3 py-2 text-xs focus:border-[#c18c5d] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="bag-address" className="block text-[11px] font-semibold text-[#0f3a20] mb-1">
                    Delivery Address (Street, Area, City &amp; Pincode) *
                  </label>
                  <textarea
                    id="bag-address"
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat / Street, Area, City, Pincode (e.g., Anna Nagar, Chennai 600040)"
                    className="w-full rounded-xl border border-[#ded5c6] p-2.5 text-xs focus:border-[#c18c5d] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company (optional)"
                    className="rounded-xl border border-[#ded5c6] px-3 py-2 text-xs focus:border-[#c18c5d] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    placeholder="Occasion (optional)"
                    className="rounded-xl border border-[#ded5c6] px-3 py-2 text-xs focus:border-[#c18c5d] focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Handwritten card message, custom branding, or delivery date..."
                  className="w-full rounded-xl border border-[#ded5c6] p-3 text-xs focus:border-[#c18c5d] focus:outline-none"
                />

                {error && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0f3a20] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#194f2d] transition cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Submit Order / Quote Request</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
