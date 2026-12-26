'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { buildWhatsAppUrl, FAQ_ITEMS } from '@/data/hampers'
import { WhatsAppIcon } from './Header'

const PROMISE_ITEMS = [
  ['01', 'Thoughtfully curated', "Only things we'd be genuinely happy to give someone we love, celebrating small-batch craftsmanship."],
  ['02', 'Local at heart', 'Rooted in Tamil Nadu makers, women artisans, potters, and regional food creators.'],
  ['03', 'Personal by design', 'Custom products, ribbons, branding (10+ MOQ), and handwritten cards around what you want to express.'],
  ['04', 'On-time dispatch', 'Standard hampers: 4–5 working days after payment. Branded orders: 6–7 working days after payment & design approval.'],
  ['05', 'Chennai & Pan-India', 'All Chennai (50% advance & 50% on delivery) and Pan-India bulk delivery for 30+ hampers (full payment before dispatch).'],
  ['06', 'Transparent quotes', 'Delivery charges depend on distance and are confirmed clearly in your quote before you make any payment.'],
] as const

export function PromiseAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div id="promise">
      <section className="vn-promise vn-section-wrap">
        <div className="vn-center-heading">
          <span className="vn-eyebrow">THE VINORO PROMISE</span>
          <h2>
            The thought is in <em>every detail.</em>
          </h2>
          <p>
            We believe a good gift should feel special before it&apos;s even opened. Here&apos;s what goes into every Vinoro hamper.
          </p>
        </div>

        <div className="vn-promise-grid">
          {PROMISE_ITEMS.map(([num, title, copy]) => (
            <div key={num} className="vn-promise-item">
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>

        <div className="vn-promise-bottom">
          <div>
            <b className="font-display text-2xl font-semibold text-[#103f29] block">
              For people who make life lovely.
            </b>
            <p className="m-0 text-sm text-[#526054]">
              Every Vinoro hamper begins with one simple thought: how can we make someone feel special today?
            </p>
          </div>
          <a href="#collections" className="vn-btn vn-btn-dark">
            <span>Shop with meaning</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section id="faq" className="vn-faq-section vn-section-wrap">
        <div className="vn-faq-layout">
          <div>
            <span className="vn-eyebrow">GIFTING GUIDE &amp; ANSWERS</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#103f29] mt-2 mb-3">
              Frequently asked questions
            </h2>
            <p className="text-sm sm:text-base text-[#526054] leading-relaxed">
              Direct answers on MOQs, Chennai vs Pan-India bulk delivery, distance-based delivery charges, payment terms, dispatch timelines, and food allergens.
            </p>

            <div className="vn-faq-help-card">
              <span className="text-xs font-extrabold tracking-widest text-[#89653e] block">
                NEED AN INSTANT ANSWER?
              </span>
              <p className="my-4 text-sm font-medium text-[#183e2c] leading-relaxed">
                Have a specific timeline, custom item request, or multi-city bulk requirement? Speak directly with our Chennai studio.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello Vinoro Hampers! I have a quick question about custom gifting.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="vn-btn vn-btn-dark"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>ASK ON WHATSAPP</span>
              </a>
            </div>
          </div>

          <div className="vn-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <article
                  key={item.q}
                  className={isOpen ? 'vn-faq-item active' : 'vn-faq-item'}
                >
                  <button
                    type="button"
                    className="vn-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="text-[#89653e] text-xl font-normal" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5">
                      <p className="m-0 text-sm sm:text-base text-[#526054] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
