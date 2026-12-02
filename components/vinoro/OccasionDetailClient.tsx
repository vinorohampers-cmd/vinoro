'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import type { HamperProduct } from '@/data/hampers'
import type { OccasionLandingPage } from '@/data/seo'
import { CorporateStudio } from './CorporateStudio'
import { FooterAndLegal } from './FooterAndLegal'
import { HamperQuickViewModal } from './HamperQuickViewModal'
import { Header } from './Header'
import { ProductCard } from './ProductCard'
import { PurposeConcierge } from './PurposeConcierge'
import { QuoteBagDrawer } from './QuoteBagDrawer'
import type { BagLineItem } from './types'

const BAG_STORAGE_KEY = 'vinoro-quote-bag-v1'
const WISHLIST_STORAGE_KEY = 'vinoro-wishlist-v1'

export function OccasionDetailClient({
  occasion,
  matchingHampers,
}: {
  occasion: OccasionLandingPage
  matchingHampers: HamperProduct[]
}) {
  const [bag, setBag] = useState<BagLineItem[]>([])
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [bagOpen, setBagOpen] = useState(false)
  const [conciergeOpen, setConciergeOpen] = useState(false)
  const [quickViewHamper, setQuickViewHamper] = useState<HamperProduct | null>(null)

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

  function handleAddToBag(hamper: HamperProduct, qty = 1, giftNote?: string) {
    const existingIndex = bag.findIndex(
      (item) =>
        item.kind === 'curated' &&
        item.hamperId === hamper.id &&
        (item.giftNote || '') === (giftNote || '')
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
          key: `${hamper.id}-${Date.now()}`,
          kind: 'curated',
          hamperId: hamper.id,
          name: hamper.name,
          image: hamper.image,
          unitPrice: hamper.price,
          quantity: qty,
          packaging: hamper.packaging,
          giftNote,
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

      <main id="main-content" className="flex-1">
        {/* Hero Banner */}
        <section className="py-12 sm:py-18 px-4 sm:px-6 lg:px-8 bg-[#f3ede3]/70 border-b border-[#e2dacd]">
          <div className="max-w-7xl mx-auto space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f3a20] hover:text-[#c18c5d]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to All Vinoro Curations
            </Link>

            <div className="max-w-3xl space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d]">
                {occasion.eyebrow}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f3a20] leading-[1.06]">
                {occasion.headline}
              </h1>
              <p className="text-sm sm:text-base text-[#2c332c] leading-relaxed">
                {occasion.answerSummary}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              {occasion.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-[#fdfcf8] border border-[#e2dacd] p-4 flex items-start gap-2.5 text-xs text-[#0f3a20]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#c18c5d] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConciergeOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0f3a20] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#e7c97c]" />
                Ask AI Concierge for Custom Match
              </button>
              <Link
                href="/#build-your-own"
                className="inline-flex items-center gap-2 rounded-full border border-[#0f3a20] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0f3a20]"
              >
                <span>Build Custom Hamper</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Recommended Hampers */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-3xl font-semibold text-[#0f3a20] mb-8">
              Recommended curations for {occasion.title}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingHampers.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onQuickView={setQuickViewHamper}
                  onAddToBag={(h) => handleAddToBag(h, 1)}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Occasion-specific AEO FAQs */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#f3ede3]/50 border-t border-[#e2dacd]">
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#0f3a20] mb-6">
              Common Questions
            </h2>
            {occasion.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-[#fdfcf8] border border-[#ded5c6] p-5 space-y-2"
              >
                <h3 className="font-display text-xl font-semibold text-[#0f3a20]">{faq.q}</h3>
                <p className="text-sm text-[#5d635a] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <CorporateStudio />
      </main>

      <FooterAndLegal onOpenConcierge={() => setConciergeOpen(true)} />

      <PurposeConcierge
        onQuickView={(hamper) => {
          setConciergeOpen(false)
          setQuickViewHamper(hamper)
        }}
        onAddToBag={(hamper) => handleAddToBag(hamper, 1)}
        drawerOpen={conciergeOpen}
        onCloseDrawer={() => setConciergeOpen(false)}
      />

      <HamperQuickViewModal
        hamper={quickViewHamper}
        isWishlisted={quickViewHamper ? wishlistIds.includes(quickViewHamper.id) : false}
        onClose={() => setQuickViewHamper(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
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
