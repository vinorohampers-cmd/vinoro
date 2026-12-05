'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import type { HamperProduct } from '@/data/hampers'
import { FooterAndLegal } from './FooterAndLegal'
import { HamperQuickViewModal } from './HamperQuickViewModal'
import { Header } from './Header'
import { PurposeConcierge } from './PurposeConcierge'
import { QuoteBagDrawer } from './QuoteBagDrawer'
import type { BagLineItem } from './types'

const BAG_STORAGE_KEY = 'vinoro-quote-bag-v1'
const WISHLIST_STORAGE_KEY = 'vinoro-wishlist-v1'

export interface PolicySection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export function PolicyPageClient({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string
  title: string
  intro: string
  sections: PolicySection[]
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

      <main id="main-content" className="flex-1 py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f3a20] hover:text-[#c18c5d] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Vinoro Hampers
          </Link>

          <div className="rounded-[2rem] border border-[#ded5c6] bg-[#f3ede3]/55 p-6 sm:p-10 lg:p-12 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18c5d] mb-2">
              {eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#0f3a20] tracking-tight">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-[#2c332c] leading-relaxed mt-4 pb-8 border-b border-[#e2dacd]">
              {intro}
            </p>

            <div className="divide-y divide-[#e2dacd]">
              {sections.map((section) => (
                <section key={section.heading} className="py-6 space-y-3">
                  <h2 className="font-display text-2xl font-semibold text-[#0f3a20]">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((para) => (
                    <p key={para} className="text-sm sm:text-base text-[#4a5148] leading-relaxed">
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 text-sm sm:text-base text-[#4a5148]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="text-[#c18c5d] font-bold mt-0.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#e2dacd] flex flex-wrap gap-3 text-xs">
              <Link
                href="/shipping-policy"
                className="rounded-full border border-[#ded5c6] bg-[#fdfcf8] px-4 py-2 font-semibold text-[#0f3a20] hover:border-[#c18c5d]"
              >
                Shipping &amp; Bulk Policy
              </Link>
              <Link
                href="/privacy-policy"
                className="rounded-full border border-[#ded5c6] bg-[#fdfcf8] px-4 py-2 font-semibold text-[#0f3a20] hover:border-[#c18c5d]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="rounded-full border border-[#ded5c6] bg-[#fdfcf8] px-4 py-2 font-semibold text-[#0f3a20] hover:border-[#c18c5d]"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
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
