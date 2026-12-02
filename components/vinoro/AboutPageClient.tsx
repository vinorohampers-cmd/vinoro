'use client'

import { useEffect, useState } from 'react'
import type { HamperProduct } from '@/data/hampers'
import { AboutSection } from './AboutSection'
import { FooterAndLegal } from './FooterAndLegal'
import { HamperQuickViewModal } from './HamperQuickViewModal'
import { Header } from './Header'
import { ImpactBar } from './ImpactBar'
import { PromiseAndFaq } from './PromiseAndFaq'
import { PurposeConcierge } from './PurposeConcierge'
import { QuoteBagDrawer } from './QuoteBagDrawer'
import type { BagLineItem } from './types'

const BAG_STORAGE_KEY = 'vinoro-quote-bag-v1'
const WISHLIST_STORAGE_KEY = 'vinoro-wishlist-v1'

export function AboutPageClient() {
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

      <main id="main-content" className="flex-1 pt-4">
        <AboutSection standalone />
        <ImpactBar />
        <PromiseAndFaq />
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
        onUpdateQty={(key, quantity) =>
          updateBag(bag.map((item) => (item.key === key ? { ...item, quantity } : item)))
        }
        onRemoveItem={(key) => updateBag(bag.filter((item) => item.key !== key))}
        onClearBag={() => updateBag([])}
      />
    </div>
  )
}
