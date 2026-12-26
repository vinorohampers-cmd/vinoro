'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Heart, Menu, ShoppingBag, Sparkles, X } from 'lucide-react'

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
  { label: 'Home', href: '/#home' },
  { label: 'Shop Hampers', href: '/#collections' },
  { label: 'Collections', href: '/#special-collections' },
  { label: 'Build a Hamper', href: '/#customise' },
  { label: 'Our Story', href: '/#story' },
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
      <div className="vn-topbar">
        <span>✦ THOUGHTFUL GIFTING, BEAUTIFULLY CURATED · CHENNAI &amp; PAN-INDIA (30+)</span>
        <span className="vn-topbar-secondary flex items-center gap-3">
          <span>DISPATCH: 4–5 DAYS STD · 6–7 DAYS BRANDED</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onOpenConcierge}
            className="inline-flex items-center gap-1 text-[#d8b77d] hover:text-white underline underline-offset-4 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI GIFT FINDER</span>
          </button>
        </span>
      </div>

      <header className="vn-navbar">
        <Link
          href="/"
          className="vn-brand-logo"
          onClick={() => setMenuOpen(false)}
          aria-label="Vinoro Hampers home"
        >
          <img
            src="/vinoro-logo.jpeg"
            alt="Vinoro Hampers crest"
            className="vn-brand-logo-image"
          />
          <div className="vn-brand-text">
            <span>Vinoro Hampers</span>
            <p>ROOTED IN TAMIL NADU</p>
          </div>
        </Link>

        <nav
          id="main-navigation"
          aria-label="Primary navigation"
          className={menuOpen ? 'vn-nav-links open' : 'vn-nav-links'}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            className="vn-mobile-nav-cta"
            onClick={() => {
              setMenuOpen(false)
              onOpenConcierge()
            }}
          >
            <Sparkles className="w-4 h-4 text-[#d8b77d]" />
            <span>AI Gift Finder</span>
          </button>
        </nav>

        <div className="vn-nav-actions">
          <button
            type="button"
            onClick={onShowWishlistOnly}
            aria-label={`Saved hampers (${wishlistCount})`}
            className="vn-cart-button hidden sm:inline-flex"
            title="Saved hampers"
          >
            <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-[#b17f4e] text-[#b17f4e]' : ''}`} />
            {wishlistCount > 0 && <span className="tabular-nums">{wishlistCount}</span>}
          </button>

          <button
            type="button"
            className="vn-nav-cta"
            onClick={onOpenConcierge}
          >
            <Sparkles className="w-4 h-4 text-[#d8b77d]" />
            <span>AI Finder</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            className="vn-cart-button"
            onClick={onOpenBag}
            aria-label={`Open quote bag, ${bagCount} items`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">{bagCount}</span>
          </button>

          <button
            type="button"
            className="vn-menu-button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>
    </>
  )
}
