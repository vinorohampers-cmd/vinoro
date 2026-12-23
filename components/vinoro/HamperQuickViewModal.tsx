'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ArrowUpRight, Check, Heart, Minus, Package, Plus, Truck, X } from 'lucide-react'
import {
  ALLERGEN_NOTE,
  buildWhatsAppUrl,
  DELIVERY_CHARGE_NOTE,
  DISPATCH_NOTE,
  PAYMENT_TERMS_NOTE,
  type HamperProduct,
} from '@/data/hampers'
import { WhatsAppIcon } from './Header'

interface HamperQuickViewModalProps {
  hamper: HamperProduct | null
  isWishlisted: boolean
  onClose: () => void
  onAddToBag: (hamper: HamperProduct, quantity: number, giftNote?: string) => void
  onToggleWishlist: (hamperId: string) => void
}

export function HamperQuickViewModal({
  hamper,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}: HamperQuickViewModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [giftNote, setGiftNote] = useState('')

  useEffect(() => {
    if (hamper) {
      setQuantity(1)
      setGiftNote('')
    }
  }, [hamper])

  useEffect(() => {
    if (!hamper) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hamper, onClose])

  if (!hamper) return null

  const estimatedTotal = hamper.price * quantity
  const qualifiesBulkBranding = quantity >= 10
  const qualifiesPanIndia = quantity >= 30

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f3a20]/50 backdrop-blur-xs p-2.5 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${hamper.name} details`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-3xl sm:rounded-[2rem] bg-[#fdfcf8] border border-[#ded5c6] shadow-2xl grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#fdfcf8]/95 border border-[#ded5c6] flex items-center justify-center text-[#0f3a20] hover:bg-[#f3ede3] transition cursor-pointer shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Column */}
        <div className="lg:col-span-5 bg-[#f3ede3] p-4 sm:p-7 flex flex-col justify-center">
          <div className="rounded-2xl overflow-hidden bg-[#efe7da] border border-[#e2dacd]">
            <img
              src={hamper.image}
              alt={hamper.name}
              className="w-full max-h-[380px] sm:max-h-[460px] object-contain mx-auto"
            />
          </div>
        </div>

        {/* Right Details & Action Column */}
        <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col min-w-0">
          <div className="flex flex-wrap items-center gap-2 pr-10">
            <span className="rounded-full bg-[#0f3a20] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e7c97c]">
              #{hamper.number} · {hamper.tier}
            </span>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-3 mt-3">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0f3a20]">
              {hamper.name}
            </h2>
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl sm:text-3xl font-semibold text-[#0f3a20] tabular-nums">
                {hamper.priceDisplay}
              </span>
              <button
                type="button"
                onClick={() => onToggleWishlist(hamper.id)}
                aria-label="Toggle wishlist"
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#c18c5d] border-[#c18c5d] text-white'
                    : 'border-[#ded5c6] text-[#0f3a20] hover:border-[#c18c5d]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <p className="font-editorial italic text-xl text-[#c18c5d] mt-1">{hamper.tagline}</p>

          {/* Complete Itemized Checklist */}
          <div className="mt-5 pt-5 border-t border-[#e2dacd]">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c18c5d] mb-3">
              What&apos;s inside ({hamper.contents.length} items)
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1e241e]">
              {hamper.contents.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0f3a20] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {hamper.hasFood && (
              <p className="mt-3 text-[11px] text-[#525950] italic">{ALLERGEN_NOTE}</p>
            )}
          </div>

          {/* Packaging & Ideal For */}
          <div className="grid sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-[#e2dacd] text-xs">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] mb-1.5">
                <Package className="w-3.5 h-3.5" />
                Packaging
              </span>
              <p className="text-[#525950] leading-relaxed">{hamper.packaging}</p>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] block mb-1.5">
                Ideal for
              </span>
              <div className="flex flex-wrap gap-1.5">
                {hamper.ideal.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#ded5c6] bg-[#f3ede3]/60 px-2.5 py-0.5 text-[11px] text-[#0f3a20]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Customisation Note */}
          <div className="mt-5 pt-5 border-t border-[#e2dacd]">
            <label
              htmlFor="quickview-gift-note"
              className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] block mb-1.5"
            >
              Personalised Card Note / Customisation Request
            </label>
            <input
              id="quickview-gift-note"
              type="text"
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
              placeholder="Write your card note or specify items/packaging to customise..."
              className="w-full rounded-xl border border-[#ded5c6] bg-[#f9f6f0] px-3.5 py-2.5 text-xs text-[#1e241e] placeholder:text-[#787f74] focus:border-[#c18c5d] focus:outline-none"
            />
          </div>

          {/* Quantity & Live Shipping / MOQ Tier Feedback */}
          <div className="mt-5 pt-5 border-t border-[#e2dacd] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold text-[#0f3a20]">Quantity:</span>
                <div className="inline-flex items-center rounded-full border border-[#ded5c6] bg-[#f3ede3]/70">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 flex items-center justify-center text-[#0f3a20] hover:bg-[#e7dfd1] rounded-l-full cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    aria-label="Hamper quantity"
                    className="w-12 text-center bg-transparent text-xs font-bold text-[#0f3a20] tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-8 h-8 flex items-center justify-center text-[#0f3a20] hover:bg-[#e7dfd1] rounded-r-full cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase tracking-[0.12em] text-[#525950] block">
                  Package Subtotal
                </span>
                <span className="font-display text-2xl font-semibold text-[#0f3a20] tabular-nums">
                  ₹{estimatedTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ede3] px-3 py-1 text-[#0f3a20]">
                <Truck className="w-3.5 h-3.5 text-[#c18c5d]" />
                {qualifiesPanIndia
                  ? 'Pan-India Bulk Delivery Unlocked (30+ hampers)'
                  : 'Chennai All-Area Delivery · Add 30+ for Pan-India'}
              </span>
              {qualifiesBulkBranding && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f3a20]/10 px-3 py-1 font-semibold text-[#0f3a20]">
                  <Check className="w-3.5 h-3.5 text-[#0f3a20]" />
                  Eligible for Custom Logo Branding (10+ MOQ)
                </span>
              )}
            </div>

            <div className="text-[11px] text-[#525950] space-y-0.5">
              <p>{DISPATCH_NOTE}</p>
              <p>{DELIVERY_CHARGE_NOTE} {PAYMENT_TERMS_NOTE}.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(hamper, quantity, giftNote.trim() || undefined)
                  onClose()
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0f3a20] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fdfcf8] hover:bg-[#194f2d] transition cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#e7c97c]" />
                Add {quantity} to Quote Bag
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Hello Vinoro Hampers! I want to customise ${quantity}x "${hamper.name}" (${hamper.priceDisplay} each).${
                    giftNote ? ` Customisation/Note: ${giftNote}` : ''
                  }`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0f3a20] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#0f3a20] hover:bg-[#f3ede3] transition"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                Customise on WhatsApp
              </a>

              <Link
                href={`/hampers/${hamper.slug}`}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1 rounded-full border border-[#ded5c6] px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#0f3a20] hover:bg-[#f3ede3] transition"
                title="Open dedicated product page"
              >
                <span>Full Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
