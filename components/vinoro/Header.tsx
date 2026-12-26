'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Heart, Menu, ShoppingBag, Sparkles, X } from 'lucide-react'

interface HeaderProps {
  bagCount: number
  wishlistCount: number
  onOpenBag: () => void
  onOpenConcierge: () => void
  onShowWishlistOnly: () => void
}

export function WhatsAppIcon({
  className = 'w-4 h-4',
  variant = 'brand',
}: {
  className?: string
  variant?: 'brand' | 'white'
}) {
  if (variant === 'white') {
    return (
      <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 3C8.82 3 3 8.82 3 16c0 2.49.7 4.82 1.92 6.8L3.66 28.5l5.86-1.54A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.62c-2.1 0-4.06-.61-5.71-1.66l-.41-.25-3.48.91.93-3.39-.27-.43A10.56 10.56 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62Zm5.82-7.93c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
        />
      </svg>
    )
  }

  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.02 6.5c-5.23 0-9.48 4.24-9.48 9.46 0 1.82.52 3.52 1.41 4.97l-.92 4.16 4.28-1.12a9.45 9.45 0 0 0 4.71 1.25c5.23 0 9.48-4.24 9.48-9.46 0-5.22-4.25-9.46-9.48-9.46Zm0 16.95c-1.53 0-2.96-.44-4.17-1.21l-.3-.19-2.54.67.68-2.47-.2-.32a7.69 7.69 0 0 1-1.22-4.17c0-4.28 3.48-7.75 7.75-7.75 4.28 0 7.75 3.47 7.75 7.75s-3.47 7.75-7.75 7.75Zm4.25-5.79c-.23-.12-1.38-.68-1.59-.76-.21-.08-.37-.12-.52.12-.16.23-.6.76-.74.91-.14.16-.27.18-.51.06-.23-.12-.98-.36-1.87-1.16-.69-.62-1.16-1.38-1.3-1.62-.14-.23-.01-.36.1-.47.11-.1.23-.27.35-.41.12-.14.16-.23.23-.39.08-.16.04-.29-.02-.41-.06-.12-.52-1.26-.72-1.73-.19-.45-.38-.39-.52-.4h-.45c-.16 0-.41.06-.62.29-.21.23-.81.79-.81 1.94 0 1.14.83 2.25.95 2.41.12.16 1.64 2.5 3.97 3.51.55.24.99.38 1.32.49.56.18 1.06.15 1.47.09.45-.07 1.38-.56 1.57-1.11.19-.54.19-1.01.14-1.1-.06-.1-.21-.16-.45-.27Z"
      />
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Collections', href: '/#collections' },
  { label: 'Planters & Awards', href: '/#special-collections' },
  { label: 'Customise', href: '/#customise' },
  { label: 'Mumma', href: '/#mama' },
  { label: 'Corporate', href: '/#corporate' },
  { label: 'About', href: '/about' },
]

export function Header({
  bagCount,
  wishlistCount,
  onOpenBag,
  onOpenConcierge,
  onShowWishlistOnly,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Commercial Shipping & SLA Announcement Strip */}
      <div className="bg-[#103f29] text-[#fffdf8] text-[11px] sm:text-xs tracking-[0.04em] px-3 sm:px-4 py-2 text-center border-b border-[#bd925c]/25">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>
            Serving all Chennai · <strong className="text-[#d8b77d] font-semibold">Pan-India bulk delivery</strong> (30+)
          </span>
          <span className="hidden sm:inline text-[#bd925c]" aria-hidden="true">•</span>
          <button
            type="button"
            onClick={onOpenConcierge}
            className="inline-flex items-center gap-1.5 text-[#d8b77d] hover:text-white font-semibold underline underline-offset-4 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>Ask AI Gifting Concierge</span>
          </button>
        </div>
      </div>

      <div className="sticky top-2 sm:top-3 z-30 px-2.5 sm:px-5 lg:px-8 mt-2.5 sm:mt-3">
        <header className="max-w-7xl mx-auto rounded-2xl sm:rounded-full bg-[#fbf9f4]/95 backdrop-blur-md border border-[#e9e5db] shadow-[0_8px_30px_-10px_rgba(16,63,41,0.12)] px-3 sm:px-5 py-2">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink group" aria-label="Vinoro Hampers home">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#bd925c]/70 shadow-sm shrink-0">
                <img
                  src="/vinoro-logo.jpeg"
                  alt="Vinoro Hampers crest"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="leading-tight min-w-0">
                <span className="font-display text-lg sm:text-xl font-bold text-[#103f29] tracking-tight block truncate">
                  Vinoro Hampers
                </span>
                <span className="text-[9px] uppercase tracking-[0.16em] text-[#b17f4e] font-semibold block truncate">
                  Rooted in Tamil Nadu
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-4" aria-label="Primary navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#53604f] hover:text-[#b17f4e] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Action Cluster */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onShowWishlistOnly}
                aria-label={`View saved hampers (${wishlistCount})`}
                className="relative inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#e8e1d5] bg-white/80 text-[#103f29] hover:border-[#b17f4e] hover:text-[#b17f4e] transition cursor-pointer shrink-0"
                title="Saved Hampers"
              >
                <Heart className="w-4 h-4" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#b17f4e] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenConcierge}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#b17f4e]/45 bg-[#f7efe4] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.11em] text-[#103f29] hover:bg-[#efe3d1] transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#b17f4e] shrink-0" />
                <span>AI Finder</span>
              </button>

              <button
                type="button"
                onClick={onOpenBag}
                aria-label={`Open quote bag (${bagCount} hampers)`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#103f29] px-3 sm:px-4 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-[#fffdf8] hover:bg-[#205c3b] transition shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#d8b77d] shrink-0" />
                <span className="hidden xs:inline sm:inline">Bag</span>
                <span className="hidden md:inline">Quote</span>
                <span className="rounded-full bg-[#bd925c] text-[#103f29] px-1.5 py-0.5 text-[10px] font-bold tabular-nums leading-none">
                  {bagCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                className="xl:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#e8e1d5] text-[#103f29] hover:bg-[#f0ebdf] transition cursor-pointer shrink-0"
              >
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Nav */}
          {menuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="xl:hidden mt-3 pt-3 pb-2 border-t border-[#e8e1d5] flex flex-col gap-1 px-1"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-[0.12em] text-[#103f29] hover:bg-[#f0ebdf]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 mt-1 border-t border-[#e8e1d5]">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenConcierge()
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#f0ebdf] py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#103f29] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#b17f4e]" />
                  <span>Open AI Concierge</span>
                </button>
              </div>
            </nav>
          )}
        </header>
      </div>
    </>
  )
}
