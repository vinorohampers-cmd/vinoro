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
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f3ede3]/80 border-y border-[#e2dacd]"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Visual Story Card */}
        <div className="lg:col-span-5 space-y-5">
          <div className="relative rounded-[2rem] overflow-hidden border border-[#ded5c6] bg-[#efe7da] shadow-lg">
            <img
              src="/images/vinoro-signature.jpg"
              alt="Hand-assembled Vinoro Hampers presentation with handwritten note"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3a20]/90 via-[#0f3a20]/45 to-transparent p-6 text-[#fdfcf8]">
              <p className="font-editorial italic text-xl text-[#e7c97c]">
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18c5d] mb-2">
              About Vinoro Hampers
            </p>
            <HeadingTag className="font-display text-3xl sm:text-5xl font-semibold text-[#0f3a20] tracking-tight leading-[1.08]">
              We don&apos;t just sell ready-made gift boxes.{' '}
              <em className="italic font-normal text-[#c18c5d]">We make gifting personal.</em>
            </HeadingTag>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-[#2c332c] leading-relaxed max-w-2xl">
            <p className="font-medium text-[#0f3a20] text-base sm:text-lg">
              Vinoro Hampers is customised because we don&apos;t believe in a one-size-fits-all approach to gifting.
            </p>
            <p className="text-[#5d635a]">
              Every customer has a different occasion, recipient, preference and budget. We curate hampers accordingly, allowing customers to choose the products, packaging, themes and personal touches that make each gift special.
            </p>
            <blockquote className="rounded-2xl bg-[#fdfcf8] border-l-4 border-[#c18c5d] px-5 py-4 font-editorial italic text-xl sm:text-2xl text-[#0f3a20] shadow-xs">
              In simple terms: We don&apos;t just sell ready-made gift boxes. We create gifting experiences around what our customers want to express.
            </blockquote>
            <p className="font-display text-lg font-semibold text-[#0f3a20]">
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
                  className="rounded-2xl bg-[#fdfcf8] border border-[#e2dacd] p-4 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-[#f3ede3] flex items-center justify-center shrink-0 text-[#c18c5d]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0f3a20]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#5d635a] leading-relaxed mt-0.5">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#0f3a20] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#fdfcf8] hover:bg-[#194f2d] transition"
            >
              <span>Build Your Custom Hamper</span>
              <ArrowRight className="w-4 h-4 text-[#e7c97c]" />
            </Link>
            <Link
              href={standalone ? '/#collections' : '/about'}
              className="inline-flex items-center gap-2 rounded-full border border-[#0f3a20] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0f3a20] hover:bg-[#0f3a20]/5 transition"
            >
              <span>{standalone ? 'Explore All 12 Curations' : 'Read Our Full About Page'}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
