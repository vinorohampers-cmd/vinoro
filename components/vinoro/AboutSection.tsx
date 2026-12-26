import Link from 'next/link'
import { ArrowRight, Gift, HeartHandshake, Palette, PackageCheck } from 'lucide-react'
import { FOUNDER_NAME, FOUNDER_ROLE } from '@/data/hampers'

interface AboutSectionProps {
  standalone?: boolean
}

const PERSONAL_PILLARS = [
  {
    icon: Gift,
    title: 'Curated Products',
    detail: 'Mix Tamil Nadu millet laddoos, pure honey, botanical skincare, or bamboo utilities to match the recipient.',
  },
  {
    icon: PackageCheck,
    title: 'Eco Packaging',
    detail: 'Choose hand-woven bamboo baskets, rigid kraft boxes, or cotton canvas pouches built to be reused.',
  },
  {
    icon: Palette,
    title: 'Tailored Themes',
    detail: 'Aligned to your occasion — new mothers, Diwali hospitality, onboarding kits, weddings, or VIP gratitude.',
  },
  {
    icon: HeartHandshake,
    title: 'Personal Touches',
    detail: 'Handwritten cards, custom ribbon palettes, and subtle company branding from 10+ hampers.',
  },
]

export function AboutSection({ standalone = false }: AboutSectionProps) {
  const HeadingTag = standalone ? 'h1' : 'h2'

  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f0ebdf]/80 border-y border-[#e8e1d5]"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Visual Story Card */}
        <div className="lg:col-span-5 space-y-5">
          <div className="relative rounded-[2rem] overflow-hidden border border-[#e8e1d5] bg-[#e9e2d5] shadow-lg">
            <img
              src="/images/vinoro-signature.jpg"
              alt="Hand-assembled Vinoro Hampers presentation with handwritten note"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#103f29]/90 via-[#103f29]/45 to-transparent p-6 text-[#fffdf8]">
              <p className="font-editorial italic text-xl text-[#d8b77d]">
                &ldquo;That&apos;s what makes Vinoro personal.&rdquo;
              </p>
              <p className="text-xs text-white/80 mt-1">
                {FOUNDER_NAME} · {FOUNDER_ROLE}
              </p>
            </div>
          </div>
        </div>

        {/* Right Editorial Narrative */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b17f4e] mb-2">
              About Vinoro Hampers
            </p>
            <HeadingTag className="font-display text-3xl sm:text-5xl font-semibold text-[#103f29] tracking-tight leading-[1.08]">
              We don&apos;t just sell ready-made gift boxes.{' '}
              <em className="italic font-normal text-[#b17f4e]">We make gifting personal.</em>
            </HeadingTag>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-[#53604f] leading-relaxed max-w-2xl">
            <p className="font-medium text-[#103f29] text-base sm:text-lg">
              Vinoro Hampers is customised because we don&apos;t believe in a one-size-fits-all approach to gifting.
            </p>
            <p className="text-[#74796d]">
              Every customer has a different occasion, recipient, preference and budget. We curate hampers accordingly, allowing customers to choose the products, packaging, themes and personal touches that make each gift special.
            </p>
            <blockquote className="rounded-2xl bg-[#fffdf8] border-l-4 border-[#b17f4e] px-5 py-4 font-editorial italic text-xl sm:text-2xl text-[#103f29] shadow-xs">
              In simple terms: We don&apos;t just sell ready-made gift boxes. We create gifting experiences around what our customers want to express.
            </blockquote>
            <p className="font-display text-lg font-semibold text-[#103f29]">
              That&apos;s what makes Vinoro personal.
            </p>
          </div>

          {/* 4 Customisation Pillars */}
          <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
            {PERSONAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-[#fffdf8] border border-[#e8e1d5] p-4 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-[#f0ebdf] flex items-center justify-center shrink-0 text-[#b17f4e]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#103f29]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#74796d] leading-relaxed mt-0.5">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/#build-your-own"
              className="inline-flex items-center gap-2 rounded-full bg-[#103f29] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#fffdf8] hover:bg-[#205c3b] transition"
            >
              <span>Build Your Custom Hamper</span>
              <ArrowRight className="w-4 h-4 text-[#d8b77d]" />
            </Link>
            <Link
              href={standalone ? '/#collections' : '/about'}
              className="inline-flex items-center gap-2 rounded-full border border-[#103f29] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#103f29] hover:bg-[#103f29]/5 transition"
            >
              <span>{standalone ? 'Explore All 12 Curations' : 'Read Our Full About Page'}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
