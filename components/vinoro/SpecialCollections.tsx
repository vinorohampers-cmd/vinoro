'use client'

import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, SPECIAL_COLLECTIONS } from '@/data/hampers'
import { WhatsAppIcon } from './Header'

const COLLECTION_IMAGES: Record<string, string> = {
  'green-gifting': '/images/nature-lover-wide.webp',
  'essential-edit': '/images/desk-darling-wide.webp',
  'legacy-collection': '/images/royal-tamil.jpg',
}

const COLLECTION_DESCRIPTIONS: Record<string, string> = {
  'green-gifting': 'Thoughtful green gifts that bring a little nature into every space.',
  'essential-edit':
    'Everyday essentials, thoughtfully brought together for meaningful corporate gifting.',
  'legacy-collection':
    'Celebrate achievements and recognise excellence with memorable awards.',
}

export function SpecialCollections() {
  return (
    <section
      id="special-collections"
      className="vn-new-collections vn-section-wrap"
    >
      <div className="vn-section-heading">
        <div>
          <span className="vn-eyebrow">MORE WAYS TO MAKE AN IMPRESSION</span>
          <h2>
            Thoughtful gifts. <em>Lasting impressions.</em>
          </h2>
        </div>
        <p>
          From sustainable green gifting to corporate essentials and prestigious recognition awards. Minimum 10 pieces per order.
        </p>
      </div>

      <div className="vn-new-collection-grid">
        {SPECIAL_COLLECTIONS.map((col) => {
          const imageSrc = COLLECTION_IMAGES[col.id] || '/images/desk-darling-wide.webp'
          return (
            <article key={col.id} id={col.slug} className="vn-new-collection-card">
              <div className="vn-new-collection-image">
                <img src={imageSrc} alt={col.name} loading="lazy" />
                <span>{col.subtitle || `COLLECTION ${col.number}`}</span>
              </div>

              <div className="vn-new-collection-content">
                <span className="vn-eyebrow">VINORO COLLECTION · {col.number}</span>
                <h3>{col.name}</h3>
                <p className="vn-new-collection-description">
                  {COLLECTION_DESCRIPTIONS[col.id] || col.startingPriceLine}
                </p>

                <div className="vn-new-collection-products">
                  <h4>THE COLLECTION INCLUDES</h4>
                  {col.items.map((item, idx) => (
                    <div key={item} className="vn-new-collection-product">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <b>{item}</b>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Vinoro Hampers!\n\nI am interested in your ${col.name}.\n\nProduct: ${item}\nStarting Price: ${col.startingPriceLine}\nMinimum Order: ${col.moqLine}\n\nPlease share more details, customisation options and final pricing.\n\nThank you!`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire about ${item} on WhatsApp`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>

                <div className="vn-new-collection-ideal">
                  <b>IDEAL FOR</b>
                  <p>{col.idealFor.join(' · ')}</p>
                </div>

                <div className="vn-new-collection-price">
                  <span>PRICING</span>
                  {col.priceBreakdown.map((line) => (
                    <strong key={line}>{line}</strong>
                  ))}
                  <small>{col.moqLine}</small>
                </div>

                <a
                  href={buildWhatsAppUrl(col.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vn-btn vn-btn-dark w-full mt-3.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
