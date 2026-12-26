'use client'

import { useMemo, useState } from 'react'
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react'
import { ALLERGEN_NOTE, hampers, type HamperProduct, type OccasionTag } from '@/data/hampers'
import { ProductCard } from './ProductCard'

interface CatalogExplorerProps {
  wishlistIds: string[]
  showWishlistOnly: boolean
  onSetShowWishlistOnly: (value: boolean) => void
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct) => void
  onToggleWishlist: (hamperId: string) => void
}

type CategoryFilter = 'all' | 'gifting' | 'mama' | 'wellness'
type BudgetFilter = 'all' | 'under-1000' | '1000-2500' | 'over-2500'
type SortOption = 'curated' | 'price-asc' | 'price-desc'

const OCCASION_OPTIONS: ('All Occasions' | OccasionTag)[] = [
  'All Occasions',
  'Corporate & Teams',
  'Festive & Diwali',
  'Wedding & Return',
  'New Mother & Baby',
  'Self-Care & Wellness',
  'VIP & Appreciation',
]

export function CatalogExplorer({
  wishlistIds,
  showWishlistOnly,
  onSetShowWishlistOnly,
  onQuickView,
  onAddToBag,
  onToggleWishlist,
}: CatalogExplorerProps) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [occasion, setOccasion] = useState<'All Occasions' | OccasionTag>('All Occasions')
  const [budget, setBudget] = useState<BudgetFilter>('all')
  const [sortBy, setSortBy] = useState<SortOption>('curated')

  const filteredHampers = useMemo(() => {
    const query = search.trim().toLowerCase()

    const list = hampers.filter((h) => {
      if (showWishlistOnly && !wishlistIds.includes(h.id)) return false
      if (category !== 'all' && h.category !== category) return false
      if (occasion !== 'All Occasions' && !h.occasions.includes(occasion)) return false

      if (budget === 'under-1000' && h.price >= 1000) return false
      if (budget === '1000-2500' && (h.price < 1000 || h.price > 2500)) return false
      if (budget === 'over-2500' && h.price <= 2500) return false

      if (query) {
        const searchable = [
          h.name,
          h.tagline,
          h.tier,
          h.packaging,
          ...h.contents,
          ...h.ideal,
          ...h.recipients,
        ]
          .join(' ')
          .toLowerCase()
        if (!searchable.includes(query)) return false
      }

      return true
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [search, category, occasion, budget, sortBy, showWishlistOnly, wishlistIds])

  const hasActiveFilters =
    search !== '' ||
    category !== 'all' ||
    occasion !== 'All Occasions' ||
    budget !== 'all' ||
    showWishlistOnly

  function resetFilters() {
    setSearch('')
    setCategory('all')
    setOccasion('All Occasions')
    setBudget('all')
    setSortBy('curated')
    onSetShowWishlistOnly(false)
  }

  return (
    <section id="collections" className="vn-collection vn-section-wrap">
      <div className="vn-section-heading">
        <div>
          <span className="vn-eyebrow">A LITTLE SOMETHING FOR EVERY MOMENT</span>
          <h2>
            Made to be <em>remembered.</em>
          </h2>
        </div>
        <p>
          Thoughtful gifts for all the moments that deserve a little more meaning — curated from ₹599 to ₹3,999.
        </p>
      </div>

      {/* Category Filter Row matching Reference */}
      <div className="vn-category-filter">
        <span>FIND YOUR KIND OF GIFT</span>
        {(
          [
            ['all', 'All Hampers'],
            ['gifting', 'Gifting Collection'],
            ['mama', 'Mumma Collection'],
            ['wellness', 'Wellness Collection'],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            className={category === val && !showWishlistOnly ? 'active' : ''}
            onClick={() => {
              onSetShowWishlistOnly(false)
              setCategory(val)
            }}
          >
            {label}
          </button>
        ))}

        <button
          type="button"
          className={showWishlistOnly ? 'active' : ''}
          onClick={() => onSetShowWishlistOnly(!showWishlistOnly)}
        >
          <Heart className="w-3.5 h-3.5 inline mr-1" />
          Saved ({wishlistIds.length})
        </button>
      </div>

      {/* Search, Budget, Sort & Occasion Filter Bar */}
      <div className="mb-7 rounded-xl border border-[#e8e1d5] bg-[#fffefa] p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#858778] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search items (millet laddoo, honey, bamboo, kumkumadi) or occasion..."
              aria-label="Search hampers"
              className="w-full rounded-lg border border-[#e8e1d5] bg-[#fffdf8] pl-10 pr-4 py-2 text-sm text-[#103f29] placeholder:text-[#858778] focus:border-[#bd925c] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value as BudgetFilter)}
              aria-label="Filter by budget"
              className="rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3 py-2 text-sm font-semibold text-[#103f29] cursor-pointer"
            >
              <option value="all">All Budgets</option>
              <option value="under-1000">Under ₹1,000</option>
              <option value="1000-2500">₹1,000 – ₹2,500</option>
              <option value="over-2500">₹2,500 &amp; Above</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort hampers"
              className="rounded-lg border border-[#e8e1d5] bg-[#fffdf8] px-3 py-2 text-sm font-semibold text-[#103f29] cursor-pointer"
            >
              <option value="curated">Sort: Package 01–12</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#efe8da]">
          <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#89653e] mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Occasion:
          </span>
          {OCCASION_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setOccasion(opt)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                occasion === opt
                  ? 'bg-[#103f29] text-[#fffdf8]'
                  : 'bg-[#f0ebdf] text-[#344b39] hover:bg-[#e5dccd]'
              }`}
            >
              {opt}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#89653e] hover:text-[#103f29] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count + Allergen Disclosure */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#596458] mb-5">
        <span>
          Showing <strong className="text-[#103f29]">{filteredHampers.length}</strong> of{' '}
          {hampers.length} gift packages
        </span>
        <span className="text-xs italic">{ALLERGEN_NOTE}</span>
      </div>

      {filteredHampers.length > 0 ? (
        <div className="vn-product-grid">
          {filteredHampers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onQuickView={onQuickView}
              onAddToBag={onAddToBag}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#e8e1d5] bg-[#fffefa] p-10 text-center">
          <h3 className="font-display text-2xl font-semibold text-[#103f29]">
            No packages match those exact filters
          </h3>
          <p className="text-sm text-[#596458] mt-2">
            Reset filters or ask our AI Gift Concierge to customise a hamper for your occasion.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="vn-btn vn-btn-dark mt-5"
          >
            Show All 12 Gift Packages
          </button>
        </div>
      )}
    </section>
  )
}
