'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import type { HamperProduct } from '@/data/hampers'
import { AboutSection } from './AboutSection'
import { CatalogExplorer } from './CatalogExplorer'
import { CorporateStudio } from './CorporateStudio'
import { CustomHamperBuilder } from './CustomHamperBuilder'
import { FooterAndLegal } from './FooterAndLegal'
import { HamperQuickViewModal } from './HamperQuickViewModal'
import { Header } from './Header'
import { Hero } from './Hero'
import { ImpactBar } from './ImpactBar'
import { MamaSpotlight } from './MamaSpotlight'
import { PromiseAndFaq } from './PromiseAndFaq'
import { PurposeConcierge } from './PurposeConcierge'
import { QuoteBagDrawer } from './QuoteBagDrawer'
import { SpecialCollections } from './SpecialCollections'
import type { BagLineItem } from './types'

const BAG_STORAGE_KEY = 'vinoro-quote-bag-v1'
const WISHLIST_STORAGE_KEY = 'vinoro-wishlist-v1'

export function VinoroStorefront() {
  const [bag, setBag] = useState<BagLineItem[]>([])
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [hydrated, setHydrated] = useState(false)

  const [quickViewHamper, setQuickViewHamper] = useState<HamperProduct | null>(null)
  const [bagOpen, setBagOpen] = useState(false)
  const [conciergeDrawerOpen, setConciergeDrawerOpen] = useState(false)
  const [showWishlistOnly, setShowWishlistOnly] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try {
      const savedBag = window.localStorage.getItem(BAG_STORAGE_KEY)
      const savedWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY)
      if (savedBag) setBag(JSON.parse(savedBag))
      if (savedWish) setWishlistIds(JSON.parse(savedWish))
    } catch {
      // Ignore storage parsing errors
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag))
    } catch {
      // Ignore quota errors
    }
  }, [bag, hydrated])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds))
    } catch {
      // Ignore quota errors
    }
  }, [wishlistIds, hydrated])

  function showToastMessage(msg: string) {
    setToast(msg)
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current))
    }, 3200)
  }

  function handleAddToBag(hamper: HamperProduct, qty = 1, giftNote?: string) {
    setBag((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.kind === 'curated' &&
          item.hamperId === hamper.id &&
          (item.giftNote || '') === (giftNote || '')
      )
      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + qty } : item
        )
      }
      return [
        ...prev,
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
      ]
    })
    showToastMessage(`Added ${qty} × ${hamper.name} to your Quote Bag`)
  }

  function handleUpdateBagQty(key: string, quantity: number) {
    setBag((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    )
  }

  function handleRemoveBagItem(key: string) {
    setBag((prev) => prev.filter((item) => item.key !== key))
  }

  function handleToggleWishlist(hamperId: string) {
    setWishlistIds((prev) => {
      const exists = prev.includes(hamperId)
      const next = exists ? prev.filter((id) => id !== hamperId) : [...prev, hamperId]
      showToastMessage(exists ? 'Removed from saved hampers' : 'Saved hamper to your shortlist')
      return next
    })
  }

  function handleShowWishlistOnly() {
    setShowWishlistOnly(true)
    const el = document.getElementById('collections')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const totalBagCount = bag.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="vn-website min-h-screen flex flex-col">
      <Header
        bagCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenBag={() => setBagOpen(true)}
        onOpenConcierge={() => setConciergeDrawerOpen(true)}
        onShowWishlistOnly={handleShowWishlistOnly}
      />

      <main id="main-content" className="flex-1">
        <Hero
          onOpenConcierge={() => setConciergeDrawerOpen(true)}
          onQuickView={setQuickViewHamper}
        />

        <ImpactBar />

        <CatalogExplorer
          wishlistIds={wishlistIds}
          showWishlistOnly={showWishlistOnly}
          onSetShowWishlistOnly={setShowWishlistOnly}
          onQuickView={setQuickViewHamper}
          onAddToBag={handleAddToBag}
          onToggleWishlist={handleToggleWishlist}
        />

        <SpecialCollections />

        {/* Editorial Message Card Section matching Reference */}
        <section className="vn-message-section">
          <div className="vn-message-layout vn-section-wrap">
            <div className="vn-message-copy">
              <span className="vn-eyebrow">A NOTE FROM THE HEART</span>
              <h2>
                Not sure what to
                <br />
                say? <em>We&apos;ll help.</em>
              </h2>
              <p className="mt-3 mb-5">
                Sometimes the right words are the hardest part. Tell our AI Gift Concierge or our studio about your recipient and we&apos;ll help you craft a hamper and message that feels just right.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#customise" className="vn-btn vn-btn-dark">
                  <span>Personalise your gift</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setConciergeDrawerOpen(true)}
                  className="vn-btn vn-btn-outline"
                >
                  <Sparkles className="w-4 h-4 text-[#bd925c]" />
                  <span>Ask AI Concierge</span>
                </button>
              </div>
            </div>

            <div className="vn-gift-letter">
              <div className="vn-letter-heading">
                <span>A LITTLE NOTE, JUST FOR YOU</span>
                <span>✳</span>
              </div>
              <p>
                &ldquo;For all that you do, for all that you are — a little something to remind you how special you are.&rdquo;
              </p>
              <div className="vn-letter-signature">
                With love, <em>Vinoro</em>
              </div>
            </div>
          </div>
        </section>

        <PurposeConcierge
          onQuickView={(hamper) => {
            setConciergeDrawerOpen(false)
            setQuickViewHamper(hamper)
          }}
          onAddToBag={(hamper) => handleAddToBag(hamper, 1)}
          drawerOpen={conciergeDrawerOpen}
          onCloseDrawer={() => setConciergeDrawerOpen(false)}
        />

        <CustomHamperBuilder />

        <MamaSpotlight
          wishlistIds={wishlistIds}
          onQuickView={setQuickViewHamper}
          onAddToBag={handleAddToBag}
          onToggleWishlist={handleToggleWishlist}
        />

        <CorporateStudio />

        <AboutSection />

        <PromiseAndFaq />
      </main>

      <FooterAndLegal onOpenConcierge={() => setConciergeDrawerOpen(true)} />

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
        onUpdateQty={handleUpdateBagQty}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={() => setBag([])}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-full bg-[#103f29] text-[#fffdf8] px-5 py-2.5 text-xs font-semibold shadow-xl border border-[#bd925c]/50"
        >
          <CheckCircle2 className="w-4 h-4 text-[#d8b77d]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}
