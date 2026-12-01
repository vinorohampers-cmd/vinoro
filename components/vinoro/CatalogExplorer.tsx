'use client'

import { useMemo, useState } from 'react'
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react'
import { hampers, type HamperProduct, type OccasionTag } from '@/data/hampers'
import { ProductCard } from './ProductCard'

interface CatalogExplorerProps {
  wishlistIds: string[]
  showWishlistOnly: boolean
  onSetShowWishlistOnly: (value: boolean) => void
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct) => void
  onToggleWishlist: (hamperId: string) => void
}

type CategoryFilter = 'all' | 'gifting' | 'mama-wellness'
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

      if (category === 'gifting' && h.category !== 'gifting') return false
      if (category === 'mama-wellness' && h.category === 'gifting') return false

      if (occasion !== 'All Occasions' && !h.occasions.includes(occasion)) return false

      if (budget === 'under-1000' && h.price >= 1000) return false
      if (budget === '1000-2500' && (h.price < 1000 || h.price > 2500)) return false
      if (budget === 'over-2500' && h.price <= 2500) return false

      if (query) {
        const searchable = [
          h.name,
          h.tagline,
          h.tier,
          h.description,
          ...h.contents,
          ...h.ideal,
          ...h.recipients,
          ...h.impactTags,
        ]
          .join(' ')
          .toLowerCase()
        if (!searchable.includes(query)) return false
      }

      return true
    })

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price)
    }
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
    <section
      id="collections"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f3ede3]/65"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d] mb-2">
              The Complete Gifting Catalog · 12 Curations
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f3a20] tracking-tight">
              Made to be <em className="italic font-normal text-[#c18c5d]">remembered.</em>
            </h2>
          </div>
          <p className="font-editorial italic text-xl text-[#264d33] max-w-md">
            Twelve considered ways to say what words sometimes cannot — from ₹599 tokens to ₹3,999 flagship chests.
          </p>
        </div>

        {/* Interactive Smart Gift Finder Toolbar */}
        <div className="rounded-3xl bg-[#fdfcf8] border border-[#ded5c6] p-4 sm:p-6 shadow-sm mb-10 space-y-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#787f74] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by item (honey, bamboo, kumkumadi), recipient, or occasion..."
                aria-label="Search hampers"
                className="w-full rounded-full border border-[#ded5c6] bg-[#fdfcf8] pl-10 pr-4 py-2.5 text-sm text-[#1e241e] placeholder:text-[#787f74] focus:border-[#c18c5d] focus:outline-none"
              />
            </div>

            {/* Category + Budget + Sort */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full bg-[#f3ede3] p-1 border border-[#e2dacd]">
                {(
                  [
                    ['all', 'All (12)'],
                    ['gifting', 'Signature Collection (8)'],
                    ['mama-wellness', 'Mama & Wellness (4)'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setCategory(val)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                      category === val
                        ? 'bg-[#0f3a20] text-[#fdfcf8] shadow-xs'
                        : 'text-[#0f3a20] hover:bg-[#e7dfd1]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value as BudgetFilter)}
                aria-label="Filter by budget"
                className="rounded-full border border-[#ded5c6] bg-[#fdfcf8] px-3.5 py-2 text-xs font-semibold text-[#0f3a20] cursor-pointer"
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
                className="rounded-full border border-[#ded5c6] bg-[#fdfcf8] px-3.5 py-2 text-xs font-semibold text-[#0f3a20] cursor-pointer"
              >
                <option value="curated">Sort: Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <button
                type="button"
                onClick={() => onSetShowWishlistOnly(!showWishlistOnly)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  showWishlistOnly
                    ? 'bg-[#c18c5d] border-[#c18c5d] text-white'
                    : 'border-[#ded5c6] bg-[#fdfcf8] text-[#0f3a20] hover:border-[#c18c5d]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${showWishlistOnly ? 'fill-current' : ''}`} />
                <span>Saved ({wishlistIds.length})</span>
              </button>
            </div>
          </div>

          {/* Occasion & Purpose Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#ece4d8]">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c18c5d] mr-1">
              <SlidersHorizontal className="w-3 h-3" />
              Purpose:
            </span>
            {OCCASION_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setOccasion(opt)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  occasion === opt
                    ? 'bg-[#0f3a20] text-[#fdfcf8]'
                    : 'bg-[#f3ede3] text-[#264d33] hover:bg-[#e5dccd]'
                }`}
              >
                {opt}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#c18c5d] hover:text-[#0f3a20] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-[#5d635a] mb-6 px-1">
          <span>
            Showing <strong className="text-[#0f3a20] tabular-nums">{filteredHampers.length}</strong> of{' '}
            <span className="tabular-nums">{hampers.length}</span> curated hampers
          </span>
          <span className="hidden sm:inline">
            Every hamper supports custom items, handwritten notes &amp; 10+ bulk logo branding
          </span>
        </div>

        {/* Product Grid */}
        {filteredHampers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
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
          <div className="rounded-3xl bg-[#fdfcf8] border border-[#ded5c6] p-12 text-center">
            <p className="font-display text-2xl font-semibold text-[#0f3a20]">
              No hampers match those exact filters.
            </p>
            <p className="text-sm text-[#5d635a] mt-2 max-w-md mx-auto">
              Try clearing your filters or use our Build Your Own Hamper studio below to compose a custom box around your budget.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full bg-[#0f3a20] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white cursor-pointer"
              >
                Reset Filters
              </button>
              <a
                href="#build-your-own"
                className="rounded-full border border-[#0f3a20] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20]"
              >
                Build Custom Hamper
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
