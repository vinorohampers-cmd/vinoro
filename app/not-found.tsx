import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-[85dvh] bg-[#fdfcf8] px-6 py-24 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 rounded-full border border-[#c6a34b] overflow-hidden shadow-md mb-8">
        <img
          src="/vinoro-logo.jpeg"
          alt="Vinoro Hampers"
          className="w-full h-full object-cover"
        />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18c5d] mb-3">
        Page not found · 404
      </p>
      <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#0f3a20] tracking-tight mb-4">
        This gift ribbon leads <em className="italic font-normal text-[#c18c5d]">somewhere new.</em>
      </h1>
      <p className="text-sm sm:text-base text-[#5d635a] max-w-md leading-relaxed mb-8">
        The page you were looking for could not be found. Explore our curated Tamil Nadu hampers or let our AI Gifting Concierge guide you.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#0f3a20] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#fdfcf8] transition hover:bg-[#1a5230]"
        >
          Back to Vinoro Home
        </Link>
        <Link
          href="/#collections"
          className="rounded-full border border-[#0f3a20] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0f3a20] transition hover:bg-[#0f3a20]/5"
        >
          Browse Hampers
        </Link>
      </div>
    </main>
  )
}
