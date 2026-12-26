'use client'

import Link from 'next/link'
import { ArrowUpRight, Heart, Plus } from 'lucide-react'
import { ALLERGEN_NOTE, buildWhatsAppUrl, type HamperProduct } from '@/data/hampers'

interface ProductCardProps {
  product: HamperProduct
  isWishlisted: boolean
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct) => void
  onToggleWishlist: (hamperId: string) => void
  variant?: 'default' | 'mama'
}

export function ProductCard({
  product,
  isWishlisted,
  onQuickView,
  onAddToBag,
  onToggleWishlist,
}: ProductCardProps) {
  return (
    <article className="vn-product-card">
      <div
        className="vn-product-image"
        onClick={() => onQuickView(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onQuickView(product)
          }
        }}
        aria-label={`Quick view ${product.name}`}
      >
        <img src={product.image} alt={`${product.name} gift hamper`} loading="lazy" />

        <span className="vn-product-tag">
          #{product.number} · {product.tier}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onToggleWishlist(product.id)
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={isWishlisted}
          className={isWishlisted ? 'vn-wishlist-btn saved' : 'vn-wishlist-btn'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <button
          type="button"
          className="vn-quick-add"
          onClick={(e) => {
            e.stopPropagation()
            onAddToBag(product)
          }}
          aria-label={`Add ${product.name} to quote bag`}
          title="Add to Quote Bag"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="vn-product-info">
        <div className="vn-product-meta">
          <span>{product.contents.length} CURATED ITEMS</span>
          <b>{product.priceDisplay}</b>
        </div>

        <h3 onClick={() => onQuickView(product)}>{product.name}</h3>

        <p>{product.tagline}</p>

        {product.hasFood && (
          <p className="mt-2 text-[12px] text-[#6d746b] italic leading-snug">
            {ALLERGEN_NOTE}
          </p>
        )}

        <div className="vn-product-footer">
          <Link href={`/hampers/${product.slug}`}>
            <span>View hamper</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={buildWhatsAppUrl(
              `Hello Vinoro Hampers! I would like to customise "${product.name}" (${product.priceDisplay}). Please share customisation options.`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Customise
          </a>
        </div>
      </div>
    </article>
  )
}
