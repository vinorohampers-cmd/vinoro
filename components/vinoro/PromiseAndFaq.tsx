'use client'

import { useState } from 'react'
import { ChevronDown, Loader2, MailCheck } from 'lucide-react'
import { FAQ_ITEMS } from '@/data/hampers'

const PROMISE_ITEMS = [
  ['01', 'Natural & Thoughtfully Sourced', 'Carefully selected small-batch products that celebrate mindful living and clean ingredients.'],
  ['02', 'Eco-Conscious Packaging', 'Hand-woven bamboo baskets, kraft boxes, and cotton canvas designed to be reused long after unboxing.'],
  ['03', 'Women-Led & Artisan Sourced', 'Directly supporting Tamil Nadu women artisans, SHGs, potters, and local food makers.'],
  ['04', '24-Hour Inquiry Resolution', 'We respect your schedule. Every individual or corporate inquiry receives a dedicated response within 24 hours.'],
  ['05', 'On-Time Order Dispatch', 'Order confirmation and dispatch strictly within 4–5 working days across confirmed runs.'],
  ['06', 'Chennai All-Area Coverage', 'Reliable doorstep logistics covering every neighbourhood in Chennai, plus 30+ Pan-India bulk dispatch.'],
  ['07', 'Bulk Customisation Perks', 'Orders of 10 hampers and above unlock product swaps, logo branding, custom ribbons, and volume pricing.'],
] as const

export function PromiseAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [subscriberContact, setSubscriberContact] = useState('')
  const [subscribing, setSubscribing] = useState(false)
  const [subscribedMsg, setSubscribedMsg] = useState<string | null>(null)
  const [subError, setSubError] = useState<string | null>(null)

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!subscriberContact.trim()) return
    setSubscribing(true)
    setSubError(null)
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'subscriber',
          contact: subscriberContact.trim(),
          interest: 'Seasonal Lookbook & Corporate Catalog',
          source: 'Promise & FAQ Band',
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Could not save subscription.')
      setSubscribedMsg(data.message)
      setSubscriberContact('')
    } catch (err) {
      setSubError(err instanceof Error ? err.message : 'Unable to subscribe.')
    } finally {
      setSubscribing(false)
    }
  }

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

        {/* FAQ + Seasonal Lookbook Bar */}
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
                Clear answers on MOQs, Chennai vs Pan-India shipping, customization, and fresh-batch food shelf life.
              </p>
            </div>

            {/* Catalog / Lookbook Lead Capture */}
            <div className="rounded-3xl bg-[#f3ede3] border border-[#ded5c6] p-5 sm:p-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c18c5d] block mb-1">
                Festive &amp; Corporate Lookbook
              </span>
              <h4 className="font-display text-xl font-semibold text-[#0f3a20]">
                Get our seasonal catalog &amp; new editions
              </h4>
              <p className="text-xs text-[#5d635a] mt-1 mb-4">
                Enter your email or WhatsApp number to receive Diwali, Women&apos;s Day &amp; corporate lookbooks.
              </p>
              {subscribedMsg ? (
                <div className="flex items-center gap-2 rounded-xl bg-[#0f3a20] text-[#fdfcf8] px-4 py-3 text-xs">
                  <MailCheck className="w-4 h-4 text-[#e7c97c] shrink-0" />
                  <span>{subscribedMsg}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    required
                    value={subscriberContact}
                    onChange={(e) => setSubscriberContact(e.target.value)}
                    placeholder="Email or WhatsApp number"
                    className="flex-1 rounded-full border border-[#ded5c6] bg-[#fdfcf8] px-4 py-2.5 text-xs focus:border-[#c18c5d] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={subscribing}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0f3a20] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#194f2d] cursor-pointer"
                  >
                    {subscribing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    Send Me Lookbook
                  </button>
                </form>
              )}
              {subError && <p className="text-xs text-red-700 mt-2">{subError}</p>}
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
