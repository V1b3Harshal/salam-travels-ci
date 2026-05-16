import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2 } from 'lucide-react'
import { OFFERS, WHATSAPP_LINK } from '../constants'

gsap.registerPlugin(ScrollTrigger)

export default function Offers() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.offer-card', {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.offers-grid', start: 'top 78%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="offres" ref={sectionRef} className="section-padding bg-cream px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-clay text-xs tracking-widest uppercase">Nos offres</span>
          <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-3 leading-tight">
            Une offre pour{' '}
            <span className="text-clay">chaque projet de voyage.</span>
          </h2>
          <p className="text-charcoal/55 text-lg max-w-xl mx-auto mt-4">
            Tous nos tarifs sont établis sur devis — nous adaptons chaque proposition
            à votre destination, votre budget et votre calendrier.
          </p>
        </div>

        <div className="offers-grid grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {OFFERS.map((offer) => (
            <div
              key={offer.id}
              className={`offer-card flex flex-col rounded-card overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                offer.highlighted
                  ? 'bg-moss shadow-2xl ring-2 ring-clay/30 lg:-mt-4 lg:mb-4'
                  : 'card-surface'
              }`}
            >
              {offer.highlighted && (
                <div className="bg-clay text-cream text-center text-xs font-mono tracking-wider py-2.5">
                  ✦ OFFRE LA PLUS POPULAIRE ✦
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                {/* Header */}
                <div className="mb-5">
                  <span
                    className={`text-xs font-mono tracking-wider ${
                      offer.highlighted ? 'text-clay' : 'text-clay'
                    }`}
                  >
                    {offer.subtitle}
                  </span>
                  <h3
                    className={`font-bold text-2xl mt-1 ${
                      offer.highlighted ? 'text-cream' : 'text-charcoal'
                    }`}
                  >
                    {offer.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mt-2 ${
                      offer.highlighted ? 'text-cream/65' : 'text-charcoal/60'
                    }`}
                  >
                    {offer.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-5">
                  <span
                    className={`font-serif italic text-4xl ${
                      offer.highlighted ? 'text-cream' : 'text-charcoal'
                    }`}
                  >
                    Sur devis
                  </span>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-3 mb-7 flex-1">
                  {offer.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={16}
                        className={`flex-shrink-0 mt-0.5 ${
                          offer.highlighted ? 'text-clay' : 'text-moss'
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          offer.highlighted ? 'text-cream/75' : 'text-charcoal/65'
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-sm btn-magnetic ${
                    offer.highlighted
                      ? 'bg-clay text-cream'
                      : 'bg-moss text-cream'
                  }`}
                >
                  {offer.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-charcoal/40 text-xs font-mono mt-10">
          Tous les prix sont établis sur devis personnalisé — aucun frais caché.
        </p>
      </div>
    </section>
  )
}
