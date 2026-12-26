import Link from 'next/link'
import { ArrowRight, Gift, Heart, Leaf, Sparkles } from 'lucide-react'
import { FOUNDER_NAME, FOUNDER_ROLE } from '@/data/hampers'

interface AboutSectionProps {
  standalone?: boolean
}

const STORY_POINTS = [
  {
    icon: Leaf,
    title: 'Rooted in local love',
    detail: 'Inspired by Tamil Nadu makers, SHGs, potters, and thoughtful finds around us.',
  },
  {
    icon: Heart,
    title: 'Thought behind every detail',
    detail: 'Nothing is added just to fill a box — every piece is chosen with intention.',
  },
  {
    icon: Sparkles,
    title: 'Made to feel special',
    detail: 'Hand-woven bamboo baskets, kraft boxes, canvas pouches, and handwritten notes.',
  },
  {
    icon: Gift,
    title: 'Customised to your budget',
    detail: 'Tailored around your occasion, recipient, preference, and personal touches.',
  },
]

export function AboutSection({ standalone = false }: AboutSectionProps) {
  const HeadingTag = standalone ? 'h1' : 'h2'

  return (
    <section id="story" className="vn-story vn-section-wrap">
      <div className="vn-story-image">
        <img
          src="/images/glow-ritual.jpg"
          alt="Hand-curated Vinoro Hampers presentation"
          loading="lazy"
        />
        <span>THOUGHTFULLY CURATED, ALWAYS · {FOUNDER_NAME.toUpperCase()}</span>
      </div>

      <div className="vn-story-content">
        <span className="vn-eyebrow">MORE THAN WHAT&apos;S INSIDE THE BOX</span>
        <HeadingTag>
          We don&apos;t just sell ready-made gift boxes.
          <br />
          <em>We make gifting personal.</em>
        </HeadingTag>

        <div className="mt-4 space-y-3 text-[#526054] text-base leading-relaxed">
          <p className="font-bold text-[#103f29]">
            Vinoro Hampers is customised because we don&apos;t believe in a one-size-fits-all approach to gifting.
          </p>
          <p>
            Every customer has a different occasion, recipient, preference and budget. We curate hampers accordingly, allowing customers to choose the products, packaging, themes and personal touches that make each gift special.
          </p>
          <p>
            In simple terms: We don&apos;t just sell ready-made gift boxes. We create gifting experiences around what our customers want to express.
          </p>
          <p className="font-display italic text-xl font-semibold text-[#103f29]">
            That&apos;s what makes Vinoro personal. — {FOUNDER_NAME}, {FOUNDER_ROLE}
          </p>
        </div>

        <div className="vn-story-points">
          {STORY_POINTS.map((point) => {
            const Icon = point.icon
            return (
              <div key={point.title}>
                <Icon className="w-5 h-5 text-[#bd925c]" />
                <b>{point.title}</b>
                <small>{point.detail}</small>
              </div>
            )
          })}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/#collections" className="vn-btn vn-btn-dark">
            <span>Find a thoughtful gift</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          {!standalone && (
            <Link href="/about" className="vn-btn vn-btn-outline">
              <span>Read our full story</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
