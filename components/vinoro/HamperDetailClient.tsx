'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, Check, Heart, Minus, Package, Plus, Sparkles, Truck } from 'lucide-react'
import {
  ALLERGEN_NOTE,
  buildWhatsAppUrl,
  DELIVERY_CHARGE_NOTE,
  hampers,
  PAYMENT_TERMS_NOTE,
  type HamperProduct,
} from '@/data/hampers'
import { FooterAndLegal } from './FooterAndLegal'
import { Header, WhatsAppIcon } from './Header'
import { ProductCard } from './ProductCard'
import { PurposeConcierge } from './PurposeConcierge'
import { QuoteBagDrawer } from './QuoteBagDrawer'
import type { BagLineItem } from './types'

const BAG_STORAGE_KEY = 'vinoro-quote-bag-v1'
const WISHLIST_STORAGE_KEY = 'vinoro-wishlist-v1'

export function HamperDetailClient({ hamper }: { hamper: HamperProduct }) {
  const [bag, setBag] = useState<BagLineItem[]>([])
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [bagOpen, setBagOpen] = useState(false)
  const [conciergeOpen, setConciergeOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [giftNote, setGiftNote] = useState('')

  useEffect(() => {
    try {
      const savedBag = window.localStorage.getItem(BAG_STORAGE_KEY)
      const savedWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY)
      if (savedBag) setBag(JSON.parse(savedBag))
      if (savedWish) setWishlistIds(JSON.parse(savedWish))
    } catch {
      // Ignore storage errors
    }
  }, [])

  function updateBag(next: BagLineItem[]) {
    setBag(next)
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
  }

  function handleAddToBag(target: HamperProduct, qty = 1, note?: string) {
    const existingIndex = bag.findIndex(
      (item) =>
        item.kind === 'curated' &&
        item.hamperId === target.id &&
        (item.giftNote || '') === (note || '')
    )
    if (existingIndex !== -1) {
      updateBag(
        bag.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + qty } : item
        )
      )
    } else {
      updateBag([
        ...bag,
        {
          key: `${target.id}-${Date.now()}`,
          kind: 'curated',
          hamperId: target.id,
          name: target.name,
          image: target.image,
          unitPrice: target.price,
          quantity: qty,
          packaging: target.packaging,
          giftNote: note,
        },
      ])
    }
    setBagOpen(true)
  }

  function handleToggleWishlist(hamperId: string) {
    const exists = wishlistIds.includes(hamperId)
    const next = exists ? wishlistIds.filter((id) => id !== hamperId) : [...wishlistIds, hamperId]
    setWishlistIds(next)
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
  }

  const related = hampers.filter((h) => h.id !== hamper.id).slice(0, 3)
  const isWishlisted = wishlistIds.includes(hamper.id)
  const totalBagCount = bag.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfcf8]">
      <Header
        bagCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenBag={() => setBagOpen(true)}
        onOpenConcierge={() => setConciergeOpen(true)}
        onShowWishlistOnly={() => {
          window.location.href = '/#collections'
        }}
      />

      <main id="main-content" className="flex-1 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#5d635a]">
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#0f3a20] font-semibold">
              <ArrowLeft className="w-3.5 h-3.5" />
              All Hampers
            </Link>
            <span>/</span>
            <span className="text-[#c18c5d] font-semibold">{hamper.tier}</span>
            <span>/</span>
            <span className="text-[#0f3a20] font-semibold">{hamper.name}</span>
          </nav>

          {/* Main Product Layout */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[2rem] overflow-hidden bg-[#f3ede3] border border-[#ded5c6] p-4">
                <img
                  src={hamper.image}
                  alt={`${hamper.name} gift hamper`}
                  className="w-full max-h-[520px] object-contain rounded-2xl mx-auto"
                />
              </div>

              <div className="rounded-2xl bg-[#f3ede3]/75 border border-[#e2dacd] p-5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c18c5d]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Tamil Nadu Artisan &amp; Purpose Story</span>
                </div>
                <p className="text-xs sm:text-sm text-[#1e241e] leading-relaxed">{hamper.makerStory}</p>
                <p className="text-xs text-[#5d635a] leading-relaxed border-t border-[#ded5c6] pt-2.5">
                  {hamper.whyItMatters}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#0f3a20] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e7c97c]">
                  #{hamper.number} · {hamper.tier}
                </span>
                {hamper.impactTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#f3ede3] border border-[#e2dacd] px-3 py-1 text-[10px] font-semibold text-[#264d33]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f3a20]">
                    {hamper.name}
                  </h1>
                  <p className="font-editorial italic text-2xl text-[#c18c5d] mt-1">
                    {hamper.tagline}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-[#0f3a20] tabular-nums">
                    {hamper.priceDisplay}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleWishlist(hamper.id)}
                    aria-label="Toggle wishlist"
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition cursor-pointer ${
                      isWishlisted
                        ? 'bg-[#c18c5d] border-[#c18c5d] text-white'
                        : 'border-[#ded5c6] text-[#0f3a20] hover:border-[#c18c5d]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#5d635a] leading-relaxed">
                {hamper.description}
              </p>

              {/* Contents */}
              <div className="rounded-3xl bg-[#f3ede3]/60 border border-[#e2dacd] p-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c18c5d] mb-3">
                  What&apos;s inside ({hamper.contents.length} artisan items)
                </h2>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#1e241e]">
                  {hamper.contents.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0f3a20] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {hamper.hasFood && (
                  <p className="mt-4 pt-3 border-t border-[#e2dacd] text-xs text-[#5d635a] italic">
                    {ALLERGEN_NOTE}
                  </p>
                )}
              </div>

              {/* Packaging & Ideal For */}
              <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="rounded-2xl border border-[#e2dacd] p-4">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] mb-1.5">
                    <Package className="w-3.5 h-3.5" />
                    Packaging &amp; Dispatch
                  </span>
                  <p className="text-[#5d635a]">{hamper.packaging}</p>
                  <p className="text-[#0f3a20] font-semibold mt-2">
                    Dispatch: {hamper.leadTime}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e2dacd] p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] block mb-2">
                    Ideal Occasions &amp; Recipients
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {hamper.ideal.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#f3ede3] px-2.5 py-1 text-xs text-[#0f3a20]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Controls */}
              <div className="rounded-3xl border border-[#ded5c6] bg-white p-6 space-y-4 shadow-sm">
                <div>
                  <label htmlFor="detail-note" className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] mb-1.5">
                    Personalised Card Note / Customisation Request
                  </label>
                  <input
                    id="detail-note"
                    type="text"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Add a handwritten card message, ribbon shade, or company branding note..."
                    className="w-full rounded-xl border border-[#ded5c6] bg-[#fdfcf8] px-3.5 py-2.5 text-sm focus:border-[#c18c5d] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-[#0f3a20]">Quantity:</span>
                    <div className="inline-flex items-center rounded-full border border-[#ded5c6] bg-[#f3ede3]/70">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#0f3a20] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                        aria-label="Quantity"
                        className="w-12 text-center bg-transparent text-sm font-bold text-[#0f3a20] tabular-nums focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#0f3a20] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#5d635a] block">
                      Estimated Total
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#0f3a20] tabular-nums">
                      ₹{(hamper.price * quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#264d33] flex items-start gap-1.5">
                  <Truck className="w-4 h-4 text-[#c18c5d] shrink-0 mt-0.5" />
                  <span>
                    {hamper.moqNote} {DELIVERY_CHARGE_NOTE} {PAYMENT_TERMS_NOTE}.
                  </span>
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handleAddToBag(hamper, quantity, giftNote.trim() || undefined)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0f3a20] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#194f2d] transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#e7c97c]" />
                    <span>Add {quantity} to Quote Bag</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Vinoro Hampers! I would like to order or customise ${quantity}x "${hamper.name}" (${hamper.priceDisplay}).${
                        giftNote ? ` Notes: ${giftNote}` : ''
                      }`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0f3a20] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] hover:bg-[#f3ede3] transition"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Related Curations */}
          <section className="pt-12 border-t border-[#e2dacd]">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d]">
                  Explore More
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#0f3a20]">
                  Other curated hampers
                </h2>
              </div>
              <Link
                href="/#build-your-own"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] underline underline-offset-4 hover:text-[#c18c5d]"
              >
                Or build your own hamper →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  isWishlisted={wishlistIds.includes(item.id)}
                  onQuickView={(h) => {
                    window.location.href = `/hampers/${h.slug}`
                  }}
                  onAddToBag={(h) => handleAddToBag(h, 1)}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <FooterAndLegal onOpenConcierge={() => setConciergeOpen(true)} />

      <PurposeConcierge
        onQuickView={(h) => {
          window.location.href = `/hampers/${h.slug}`
        }}
        onAddToBag={(h) => handleAddToBag(h, 1)}
        drawerOpen={conciergeOpen}
        onCloseDrawer={() => setConciergeOpen(false)}
      />

      <QuoteBagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={(key, q) =>
          updateBag(bag.map((item) => (item.key === key ? { ...item, quantity: q } : item)))
        }
        onRemoveItem={(key) => updateBag(bag.filter((item) => item.key !== key))}
        onClearBag={() => updateBag([])}
      />
    </div>
  )
}
