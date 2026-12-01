'use client'

import { hampers, type HamperProduct } from '@/data/hampers'
import { ProductCard } from './ProductCard'

interface MamaSpotlightProps {
  wishlistIds: string[]
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct) => void
  onToggleWishlist: (hamperId: string) => void
}

export function MamaSpotlight({
  wishlistIds,
  onQuickView,
  onAddToBag,
  onToggleWishlist,
}: MamaSpotlightProps) {
  const mamaAndWellness = hampers.filter(
    (h) => h.category === 'mama' || h.category === 'wellness'
  )

  return (
    <section id="mama" className="mt-4">
      {/* Emotional Statement Banner */}
      <div className="rounded-t-[2.5rem] sm:rounded-t-[4rem] bg-[#0f3a20] text-[#fdfcf8] py-20 sm:py-28 px-4 sm:px-6 text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[38rem] h-[38rem] rounded-full bg-[#c6a34b]/10 blur-3xl"
        />
        <div className="max-w-3xl mx-auto relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#e7c97c] mb-4">
            By Vinoro Hampers · Signature Series
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight">
            Everyone gifts the baby.
            <br />
            <em className="italic font-normal text-[#e7c97c]">Vinoro gifts the mother.</em>
          </h2>
          <p className="font-editorial text-xl sm:text-2xl text-white/80 leading-relaxed mt-7">
            The Mama Collection is curated for the woman who just did the most extraordinary thing a human being can do — bring a life into the world. Every item is chosen for her nourishment, her comfort, and her healing.
          </p>
          <p className="font-editorial italic text-xl sm:text-2xl text-[#e7c97c] mt-4">
            Because she deserves to know she is seen.
          </p>
        </div>
      </div>

      {/* Mama & Personal Wellness Grid */}
      <div className="bg-[#eae1d3] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0f3a20] mb-2">
                Postpartum &amp; Personal Care · 09–12
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#0f3a20]">
                Gentle care, <em className="italic font-normal text-[#c18c5d]">thoughtfully curated.</em>
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4c5349] max-w-md">
              Includes our postpartum Nourish Box &amp; Mom&apos;s Edition alongside travel-ready zero-plastic wellness pouches for him and her.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mamaAndWellness.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onQuickView={onQuickView}
                onAddToBag={onAddToBag}
                onToggleWishlist={onToggleWishlist}
                variant="mama"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
