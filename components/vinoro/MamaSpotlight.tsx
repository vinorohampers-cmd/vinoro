'use client'

import { ArrowUpRight } from 'lucide-react'
import { ALLERGEN_NOTE, hampers, type HamperProduct } from '@/data/hampers'

interface MamaSpotlightProps {
  wishlistIds: string[]
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct) => void
  onToggleWishlist: (hamperId: string) => void
}

export function MamaSpotlight({ onQuickView }: MamaSpotlightProps) {
  const mamaAndWellness = hampers.filter(
    (h) => h.category === 'mama' || h.category === 'wellness'
  )

  return (
    <div id="mama">
      {/* Reference Quote Banner */}
      <section className="vn-quote-banner">
        <span className="vn-eyebrow">A LITTLE LOVE GOES A LONG WAY</span>
        <h2>
          Everyone gifts the baby.
          <br />
          <em>Vinoro gifts the mother.</em>
        </h2>
        <p>
          Because the people who care for everyone deserve to feel cared for, too. Curated with 3-in-1 nursing comfort, nourishment, and gentle recovery essentials.
        </p>
        <span className="vn-quote-mark">✳ MADE WITH MEANING ✳</span>
      </section>

      {/* Reference Featured 4-Card Showcase */}
      <section className="vn-featured vn-section-wrap">
        <div className="vn-section-heading">
          <div>
            <span className="vn-eyebrow">FOR EVERY KIND OF CELEBRATION</span>
            <h2>
              Good things, <em>beautifully shared.</em>
            </h2>
          </div>
          <p>
            The Mumma Collection &amp; Personal Wellness Kits — curated for new mothers, self-care milestones, and personal celebrations.
          </p>
        </div>

        <div className="vn-featured-grid">
          {mamaAndWellness.map((product) => (
            <article
              key={product.id}
              className="vn-featured-card"
              onClick={() => onQuickView(product)}
            >
              <img src={product.image} alt={product.name} loading="lazy" />
              <div className="vn-featured-card-body">
                <span>
                  #{product.number} · {product.tier} · {product.priceDisplay}
                </span>
                <h3>{product.name}</h3>
                <p>{product.tagline}</p>
                {product.hasFood && (
                  <p className="text-[11px] italic text-[#6d746b] mb-3">{ALLERGEN_NOTE}</p>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onQuickView(product)
                  }}
                  className="mt-auto inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-sm font-extrabold text-[#103f29] hover:text-[#89653e] cursor-pointer"
                >
                  <span>Explore hamper</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
