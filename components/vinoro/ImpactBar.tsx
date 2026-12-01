import { IMPACT_PILLARS } from '@/data/hampers'

export function ImpactBar() {
  return (
    <section
      aria-label="Vinoro impact and service standards"
      className="bg-[#f3ede3] border-y border-[#e2dacd] py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {IMPACT_PILLARS.map((pillar) => (
          <div
            key={pillar.label}
            className="flex flex-col justify-between rounded-2xl bg-[#fdfcf8]/85 border border-[#e2dacd] p-5"
          >
            <div>
              <span className="font-display text-2xl sm:text-3xl font-semibold text-[#0f3a20] tabular-nums">
                {pillar.metric}
              </span>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#c18c5d] mt-1">
                {pillar.label}
              </h2>
              <p className="text-xs text-[#5d635a] leading-relaxed mt-2.5">
                {pillar.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
