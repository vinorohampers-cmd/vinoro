'use client'

import Link from 'next/link'
import { Eye, Heart, Plus, Sparkles } from 'lucide-react'
import { ALLERGEN_NOTE, type HamperProduct } from '@/data/hampers'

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
  variant = 'default',
}: ProductCardProps) {
  const previewItems = product.contents.slice(0, 4)
  const remainingCount = Math.max(0, product.contents.length - 4)

  return (
    <article
      className={`vinoro-card rounded-3xl overflow-hidden flex flex-col h-full ${
        variant === 'mama' ? 'bg-[#fdfcf8]' : ''
      }`}
    >
      {/* Square Framed Product Photography */}
      <div className="relative aspect-square bg-[#efe7da] overflow-hidden group">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="w-full h-full block cursor-pointer text-left"
          aria-label={`Quick view ${product.name}`}
        >
          <img
            src={product.image}
            alt={`${product.name} gift hamper`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[#0f3a20]/90 backdrop-blur-xs px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e7c97c] tabular-nums">
              #{product.number}
            </span>
            {product.badge && (
              <span className="rounded-full bg-[#fdfcf8]/95 backdrop-blur-xs border border-[#ded5c6] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0f3a20]">
                {product.badge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            aria-pressed={isWishlisted}
            className={`pointer-events-auto w-9 h-9 rounded-full flex items-center justify-center border transition cursor-pointer ${
              isWishlisted
                ? 'bg-[#c18c5d] border-[#c18c5d] text-white shadow-sm'
                : 'bg-[#fdfcf8]/90 border-[#ded5c6] text-[#0f3a20] hover:border-[#c18c5d] hover:text-[#c18c5d]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Hover Quick View Pill */}
        <div className="pointer-events-none absolute bottom-3 inset-x-3 flex justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-200">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f3a20]/90 text-[#fdfcf8] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] shadow-md">
            <Eye className="w-3.5 h-3.5 text-[#e7c97c]" />
            Inspect {product.contents.length} Items
          </span>
        </div>
      </div>

      {/* Card Body with Bottom-Pinned Actions */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c18c5d]">
          <span>{product.tier}</span>
          <span>{product.contents.length} Items</span>
        </div>

        <div className="flex items-baseline justify-between gap-3 mt-1.5">
          <h3 className="font-display text-2xl font-semibold text-[#0f3a20] leading-tight">
            <Link href={`/hampers/${product.slug}`} className="hover:text-[#c18c5d] transition-colors">
              {product.name}
            </Link>
          </h3>
          <div className="text-right shrink-0">
            <span className="font-display text-xl font-semibold text-[#0f3a20] tabular-nums">
              {product.priceDisplay}
            </span>
          </div>
        </div>

        <p className="font-editorial italic text-lg text-[#264d33] mt-1 leading-snug">
          {product.tagline}
        </p>

        <p className="text-xs text-[#5d635a] leading-relaxed mt-2">
          {product.description}
        </p>

        {/* Impact Badges (Packed with Purpose inspiration) */}
        <div className="flex flex-wrap gap-1.5 mt-3.5">
          {product.impactTags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-[#f3ede3] border border-[#e2dacd] px-2.5 py-0.5 text-[10px] font-semibold text-[#264d33]"
            >
              <Sparkles className="w-2.5 h-2.5 text-[#c18c5d]" />
              {tag}
            </span>
          ))}
        </div>

        {/* Itemized Highlight Preview */}
        <div className="mt-4 pt-3.5 border-t border-[#e8e1d5] text-xs text-[#5d635a]">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] block mb-1.5">
            Highlights inside
          </span>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
            {previewItems.map((item) => (
              <li key={item} className="truncate flex items-center gap-1.5">
                <span className="text-[#c18c5d]" aria-hidden="true">·</span>
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
          {remainingCount > 0 && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="mt-1.5 text-[11px] font-semibold text-[#0f3a20] hover:text-[#c18c5d] underline underline-offset-4 cursor-pointer"
            >
              + {remainingCount} more artisan items &amp; packaging details
            </button>
          )}
          {product.hasFood && (
            <p className="mt-2 text-[10px] text-[#787f74] italic">{ALLERGEN_NOTE}</p>
          )}
        </div>

        {/* Bottom-Pinned Actions */}
        <div className="mt-auto pt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0f3a20]/30 bg-transparent px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0f3a20] hover:bg-[#f3ede3] transition cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToBag(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0f3a20] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#fdfcf8] hover:bg-[#194f2d] active:scale-[0.98] transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#e7c97c]" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </article>
  )
}
