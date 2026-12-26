import { IMPACT_PILLARS } from '@/data/hampers'

export function ImpactBar() {
  return (
    <section aria-label="Vinoro impact and service standards" className="vn-highlights">
      {IMPACT_PILLARS.map((pillar) => (
        <div key={pillar.label} className="vn-highlight">
          <h3>{pillar.metric}</h3>
          <b>{pillar.label}</b>
          <span>{pillar.detail}</span>
        </div>
      ))}
    </section>
  )
}
