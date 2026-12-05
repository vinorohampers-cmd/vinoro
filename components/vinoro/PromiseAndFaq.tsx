'use client'

import { useState } from 'react'
import { ChevronDown, MessageCircleQuestion } from 'lucide-react'
import { buildWhatsAppUrl, FAQ_ITEMS } from '@/data/hampers'
import { WhatsAppIcon } from './Header'

const PROMISE_ITEMS = [
  ['01', 'Natural & Thoughtfully Sourced', 'Carefully selected small-batch products that celebrate mindful living and clean ingredients.'],
  ['02', 'Eco-Conscious Packaging', 'Hand-woven bamboo baskets, kraft boxes, and cotton canvas designed to be reused long after unboxing.'],
  ['03', 'Women-Led & Artisan Sourced', 'Directly supporting Tamil Nadu women artisans, SHGs, potters, and local food makers.'],
  ['04', '24-Hour Inquiry Resolution', 'We respect your schedule. Every individual or corporate inquiry receives a dedicated response within 24 hours.'],
  ['05', 'On-Time Order Dispatch', 'Standard hampers dispatch within 4–5 working days after payment; branded or customised orders dispatch within 6–7 working days after payment and design approval.'],
  ['06', 'Chennai & Pan-India Delivery', 'Doorstep delivery across all areas of Chennai (50% advance & 50% on delivery), plus Pan-India bulk delivery for 30+ hampers (full payment before dispatch). Delivery charges depend on distance and are confirmed in your quote.'],
  ['07', 'Bulk Customisation Perks', 'Orders of 10 hampers and above unlock product swaps, logo branding, custom ribbons, and volume pricing.'],
] as const

export function PromiseAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="promise" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fdfcf8]">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* The 7-Point Vinoro Promise */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d] mb-2">
              Our Commitment
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0f3a20]">
              The Vinoro <em className="italic font-normal text-[#c18c5d]">Promise.</em>
            </h2>
            <p className="font-editorial italic text-xl text-[#264d33] mt-2">
              Small details, held to a higher commercial and artisan standard.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-2 max-w-5xl mx-auto">
            {PROMISE_ITEMS.map(([num, title, copy]) => (
              <div
                key={num}
                className={`border-t border-[#e2dacd] py-6 flex gap-4 ${
                  num === '07' ? 'md:col-span-2' : ''
                }`}
              >
                <span className="font-editorial italic text-2xl text-[#c18c5d] shrink-0">
                  {num}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0f3a20]">{title}</h3>
                  <p className="text-xs sm:text-sm text-[#5d635a] leading-relaxed mt-1.5 max-w-xl">
                    {copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Commercial FAQ (AEO Structured Q&A) */}
        <div className="grid lg:grid-cols-12 gap-10 items-start pt-8 border-t border-[#e2dacd]">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18c5d] mb-2">
                Gifting Guide &amp; Answers
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#0f3a20]">
                Frequently asked questions
              </h3>
              <p className="text-sm text-[#5d635a] mt-2 leading-relaxed">
                Direct answers on MOQs, Chennai vs Pan-India bulk delivery, distance-based delivery charges, payment terms, dispatch timelines, and food allergens.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f3ede3] border border-[#ded5c6] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c18c5d]">
                <MessageCircleQuestion className="w-4 h-4" />
                <span>Need an Instant Answer?</span>
              </div>
              <p className="text-sm text-[#0f3a20] font-medium leading-relaxed">
                Have a specific timeline, custom item request, or multi-city bulk requirement? Speak directly with our Chennai studio.
              </p>
              <a
                href={buildWhatsAppUrl('Hello Vinoro Hampers! I have a quick question about custom gifting.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0f3a20] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#194f2d] transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[#ded5c6] bg-[#fdfcf8] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[#f3ede3]/50 transition"
                  >
                    <span className="font-display text-lg font-semibold text-[#0f3a20]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#c18c5d] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#5d635a] leading-relaxed border-t border-[#eee6d9] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
