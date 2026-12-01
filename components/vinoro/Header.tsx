'use client'

import { useState } from 'react'
import { Heart, Menu, ShoppingBag, Sparkles, X } from 'lucide-react'
import { buildWhatsAppUrl } from '@/data/hampers'

interface HeaderProps {
  bagCount: number
  wishlistCount: number
  onOpenBag: () => void
  onOpenConcierge: () => void
  onShowWishlistOnly: () => void
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.8L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.3Zm-8.4 18.1h-.1c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.9 1 1-3.8-.2-.3a9.8 9.8 0 0 1-1.5-5.2C2.3 6.4 6.7 2 12.1 2c2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm5.4-7.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1 2.2.9 3.1 1 4.2.8.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4Z" />
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'AI Concierge', href: '#concierge' },
  { label: 'Build Your Own', href: '#build-your-own' },
  { label: 'Mama Collection', href: '#mama' },
  { label: 'Corporate', href: '#corporate' },
  { label: 'Our Promise', href: '#promise' },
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
      <div className="bg-[#0f3a20] text-[#fdfcf8] text-[11px] tracking-[0.06em] px-4 py-2 text-center border-b border-[#c6a34b]/25">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>
            Serving all Chennai · <strong className="text-[#e7c97c] font-semibold">Pan-India bulk delivery</strong> for 30+ hampers
          </span>
          <span className="hidden sm:inline text-[#c6a34b]" aria-hidden="true">•</span>
          <button
            type="button"
            onClick={onOpenConcierge}
            className="inline-flex items-center gap-1.5 text-[#e7c97c] hover:text-white font-semibold underline underline-offset-4 cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            Not sure what fits your purpose? Ask our AI Gifting Concierge
          </button>
        </div>
      </div>

      <header className="sticky top-3 z-30 mx-3 sm:mx-6 lg:mx-auto max-w-7xl rounded-full bg-[#fdfcf8]/90 backdrop-blur-md border border-[#ded5c6] shadow-[0_8px_30px_-10px_rgba(15,58,32,0.14)] px-3 sm:px-5 py-2.5 mt-3">
        <div className="flex items-center justify-between gap-3">
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group" aria-label="Vinoro Hampers home">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#c6a34b]/70 shadow-sm shrink-0">
              <img
                src="/vinoro-logo.jpeg"
                alt="Vinoro Hampers crest"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="leading-tight">
              <span className="font-display text-base sm:text-lg font-semibold text-[#0f3a20] tracking-tight block">
                Vinoro Hampers
              </span>
              <span className="text-[9px] uppercase tracking-[0.18em] text-[#c18c5d] font-semibold block">
                Rooted in Tamil Nadu
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2c332c] hover:text-[#c18c5d] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onShowWishlistOnly}
              aria-label={`View saved hampers (${wishlistCount})`}
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#ded5c6] bg-white/80 text-[#0f3a20] hover:border-[#c18c5d] hover:text-[#c18c5d] transition cursor-pointer"
              title="Saved Hampers"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#c18c5d] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenConcierge}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#c18c5d]/45 bg-[#f7efe4] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0f3a20] hover:bg-[#efe3d1] transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#c18c5d] shrink-0" />
              <span>AI Finder</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open quote bag (${bagCount} hampers)`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0f3a20] px-3.5 sm:px-4 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#fdfcf8] hover:bg-[#194f2d] transition shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#e7c97c] shrink-0" />
              <span>Quote Bag</span>
              <span className="rounded-full bg-[#c6a34b] text-[#0f3a20] px-1.5 py-0.5 text-[10px] font-bold tabular-nums leading-none">
                {bagCount}
              </span>
            </button>

            <a
              href={buildWhatsAppUrl('Hello Vinoro Hampers! I would like to discuss a gifting requirement.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#0f3a20]/25 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0f3a20] hover:border-[#0f3a20] transition whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#1b7a43] shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#ded5c6] text-[#0f3a20] hover:bg-[#f3ede3] transition cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="xl:hidden mt-3 pt-3 pb-2 border-t border-[#e2dacd] flex flex-col gap-1 px-2"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-[0.12em] text-[#0f3a20] hover:bg-[#f3ede3]"
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 mt-2 pt-2 border-t border-[#e2dacd]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenConcierge()
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#f3ede3] py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0f3a20]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#c18c5d]" />
                AI Concierge
              </button>
              <a
                href={buildWhatsAppUrl('Hello Vinoro Hampers! I have a gifting requirement.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0f3a20] py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
