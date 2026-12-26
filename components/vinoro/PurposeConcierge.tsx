'use client'

import { useState, useRef, useEffect } from 'react'
import { ArrowRight, Loader2, Plus, Send, Sparkles, X } from 'lucide-react'
import { hampers, type HamperProduct } from '@/data/hampers'

interface ChatTurn {
  id: string
  role: 'user' | 'assistant'
  text: string
  detectedPurpose?: string
  recommendedHampers?: HamperProduct[]
  followUpQuestions?: string[]
  customSuggestion?: string
}

interface PurposeConciergeProps {
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct) => void
  drawerOpen: boolean
  onCloseDrawer: () => void
}

const STARTER_PROMPTS = [
  'Onboarding 40 remote employees with eco-friendly gifts under ₹2,000',
  'Thoughtful healing gift for my sister who just welcomed a baby',
  'Diwali appreciation hampers for VIP clients & NRI guests',
  'Wedding return gifts with traditional Tamil Nadu sweets under ₹1,000',
]

function ConciergePanel({
  onQuickView,
  onAddToBag,
  compact = false,
}: {
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct) => void
  compact?: boolean
}) {
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Tell me who you are celebrating, the feeling you want your gift to leave behind, your budget per hamper, or quantity. I will help clarify your gifting purpose and match the ideal Vinoro curation.',
      detectedPurpose: 'Understanding Your Purpose',
      followUpQuestions: STARTER_PROMPTS.slice(0, 3),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [turns, loading])

  async function sendPrompt(promptText: string) {
    const clean = promptText.trim()
    if (!clean || loading) return

    setError(null)
    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    }
    const nextTurns = [...turns, userTurn]
    setTurns(nextTurns)
    setInput('')
    setLoading(true)

    try {
      const apiMessages = nextTurns
        .filter((t) => t.id !== 'welcome')
        .map((t) => ({ role: t.role, content: t.text }))

      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach gifting concierge.')
      }

      const matched = Array.isArray(data.recommendedIds)
        ? data.recommendedIds
            .map((id: string) => hampers.find((h) => h.id === id))
            .filter((h: HamperProduct | undefined): h is HamperProduct => Boolean(h))
        : []

      const assistantTurn: ChatTurn = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        detectedPurpose: data.detectedPurpose,
        recommendedHampers: matched,
        followUpQuestions: data.followUpQuestions,
        customSuggestion: data.customSuggestion,
      }

      setTurns((prev) => [...prev, assistantTurn])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Starters Bar when fresh */}
      {turns.length <= 1 && (
        <div className="mb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b17f4e] mb-2">
            Try a gifting scenario
          </p>
          <div className="flex flex-wrap gap-2">
            {STARTER_PROMPTS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => sendPrompt(sample)}
                className="text-left rounded-full border border-[#e8e1d5] bg-[#fffdf8] hover:border-[#b17f4e] hover:bg-[#f7efe4] px-3.5 py-1.5 text-xs text-[#103f29] transition cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Conversation Stream */}
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto space-y-4 pr-1 ${
          compact ? 'max-h-[55vh] min-h-[300px]' : 'max-h-[430px] min-h-[290px]'
        }`}
      >
        {turns.map((turn) => (
          <div
            key={turn.id}
            className={`flex flex-col ${turn.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                turn.role === 'user'
                  ? 'bg-[#103f29] text-[#fffdf8] rounded-br-sm'
                  : 'bg-[#fffdf8] border border-[#e8e1d5] text-[#103f29] rounded-bl-sm shadow-sm'
              }`}
            >
              {turn.role === 'assistant' && turn.detectedPurpose && (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f0ebdf] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#103f29] mb-2">
                  <Sparkles className="w-3 h-3 text-[#b17f4e]" />
                  <span>{turn.detectedPurpose}</span>
                </div>
              )}
              <p className="whitespace-pre-line">{turn.text}</p>
              {turn.customSuggestion && (
                <p className="mt-2.5 pt-2.5 border-t border-[#e8e1d5] text-xs text-[#74796d]">
                  <strong className="text-[#103f29]">Customization tip:</strong> {turn.customSuggestion}
                </p>
              )}
            </div>

            {/* Recommended Hamper Mini-Cards */}
            {turn.recommendedHampers && turn.recommendedHampers.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3 w-full">
                {turn.recommendedHampers.map((hamper) => (
                  <div
                    key={hamper.id}
                    className="rounded-2xl border border-[#e8e1d5] bg-[#fffdf8] p-3 flex flex-col justify-between shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={hamper.image}
                        alt={hamper.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#e9e2d5]"
                      />
                      <div className="min-w-0">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#b17f4e] block">
                          #{hamper.number} · {hamper.tier}
                        </span>
                        <h4 className="font-display text-sm font-semibold text-[#103f29] leading-snug truncate">
                          {hamper.name}
                        </h4>
                        <p className="text-xs font-bold text-[#103f29] tabular-nums mt-0.5">
                          {hamper.priceDisplay}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[#e8e1d5]">
                      <button
                        type="button"
                        onClick={() => onQuickView(hamper)}
                        className="flex-1 rounded-full border border-[#103f29]/25 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#103f29] hover:bg-[#f0ebdf] transition cursor-pointer"
                      >
                        Quick View
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToBag(hamper)}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-[#103f29] py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#205c3b] transition cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Follow-up Quick Replies */}
            {turn.followUpQuestions && turn.followUpQuestions.length > 0 && turn.id !== 'welcome' && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {turn.followUpQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendPrompt(q)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#f0ebdf] hover:bg-[#e8e1d5] px-3 py-1 text-[11px] font-medium text-[#103f29] transition cursor-pointer"
                  >
                    <span>{q}</span>
                    <ArrowRight className="w-3 h-3 text-[#b17f4e]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="inline-flex items-center gap-2 rounded-2xl bg-[#fffdf8] border border-[#e8e1d5] px-4 py-3 text-xs text-[#74796d]">
            <Loader2 className="w-4 h-4 animate-spin text-[#b17f4e]" />
            <span>Understanding your purpose and curating matches...</span>
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 mt-2">
          {error}
        </p>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          sendPrompt(input)
        }}
        className="mt-4 flex items-center gap-2 rounded-full border border-[#d6ccbc] bg-[#fffdf8] p-1.5 pl-4 shadow-sm focus-within:border-[#b17f4e] min-w-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe occasion, recipient, or budget..."
          className="flex-1 min-w-0 bg-transparent text-sm text-[#103f29] placeholder:text-[#7e847b] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#103f29] px-4 sm:px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white disabled:opacity-45 hover:bg-[#205c3b] transition cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span>Ask AI</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  )
}

export function PurposeConcierge({
  onQuickView,
  onAddToBag,
  drawerOpen,
  onCloseDrawer,
}: PurposeConciergeProps) {
  return (
    <>
      {/* Embedded Commercial Concierge Studio Section */}
      <section
        id="concierge"
        className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fffdf8]"
      >
        <div className="max-w-7xl mx-auto rounded-3xl sm:rounded-[2rem] border border-[#e8e1d5] bg-[#f0ebdf]/70 p-4 sm:p-10 lg:p-12 shadow-[0_20px_50px_-24px_rgba(15,58,32,0.18)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#103f29] text-[#d8b77d] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] mb-4">
                <Sparkles className="w-3 h-3" />
                AI Purpose Concierge
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#103f29] tracking-tight leading-tight">
                Not sure which hamper tells your <em className="italic font-normal text-[#b17f4e]">story?</em>
              </h2>
              <p className="text-sm text-[#74796d] leading-relaxed mt-4">
                Inspired by concierge-led gifting, our AI assistant asks the right questions to understand <strong>why</strong> you are gifting — whether it is welcoming a new mother, thanking a VIP client, or uniting 100 employees across India.
              </p>

              <div className="mt-6 space-y-2.5 text-xs text-[#103f29]">
                <div className="rounded-xl bg-[#fffdf8] border border-[#e8e1d5] p-3">
                  <strong className="block font-semibold">1. Understands intent &amp; values</strong>
                  <span className="text-[#74796d]">Balances recipient profile, Tamil Nadu craft story, and budget.</span>
                </div>
                <div className="rounded-xl bg-[#fffdf8] border border-[#e8e1d5] p-3">
                  <strong className="block font-semibold">2. Live MOQ &amp; shipping guidance</strong>
                  <span className="text-[#74796d]">Automatically checks 10+ custom branding &amp; 30+ Pan-India eligibility.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0 rounded-2xl sm:rounded-3xl bg-[#fffdf8]/95 border border-[#e8e1d5] p-3.5 sm:p-6 shadow-sm">
              <ConciergePanel onQuickView={onQuickView} onAddToBag={onAddToBag} />
            </div>
          </div>
        </div>
      </section>

      {/* Slide-over AI Concierge Drawer (from header / floating trigger) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#103f29]/40 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Vinoro AI Gifting Concierge"
        >
          <div className="relative w-full max-w-2xl bg-[#f0ebdf] h-full shadow-2xl flex flex-col p-5 sm:p-7 overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#e8e1d5]">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b17f4e] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Purpose-Driven AI Advisor
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#103f29]">
                  Vinoro Gifting Concierge
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close AI Concierge"
                className="w-9 h-9 rounded-full border border-[#e8e1d5] bg-[#fffdf8] flex items-center justify-center text-[#103f29] hover:bg-[#e8e1d5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <ConciergePanel onQuickView={onQuickView} onAddToBag={onAddToBag} compact />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
