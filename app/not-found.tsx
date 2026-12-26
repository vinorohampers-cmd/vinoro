import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-[85dvh] bg-[#f7f3ea] px-6 py-24 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 rounded-full border border-[#bd925c] overflow-hidden shadow-md mb-8">
        <img
          src="/vinoro-logo.jpeg"
          alt="Vinoro Hampers"
          className="w-full h-full object-cover"
        />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b17f4e] mb-3">
        Page not found · 404
      </p>
      <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#103f29] tracking-tight mb-4">
        This gift ribbon leads <em className="italic font-normal text-[#b17f4e]">somewhere new.</em>
      </h1>
      <p className="text-sm sm:text-base text-[#74796d] max-w-md leading-relaxed mb-8">
        The page you were looking for could not be found. Explore our curated Tamil Nadu hampers or let our AI Gifting Concierge guide you.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#103f29] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#fffdf8] transition hover:bg-[#205c3b]"
        >
          Back to Vinoro Home
        </Link>
        <Link
          href="/#collections"
          className="rounded-full border border-[#103f29] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#103f29] transition hover:bg-[#103f29]/5"
        >
          Browse Hampers
        </Link>
      </div>
    </main>
  )
}
