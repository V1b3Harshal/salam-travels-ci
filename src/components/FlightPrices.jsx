import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plane, ArrowRight, Info } from 'lucide-react'
import { FLIGHT_ROUTES, WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants'

gsap.registerPlugin(ScrollTrigger)

const WhatsAppIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

function RouteRow({ route, isEven }) {
  const whatsappMsg = encodeURIComponent(
    `Bonjour Salam Travels CI, je souhaite réserver un billet Abidjan → ${route.dest}.`
  )
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`

  return (
    <div
      className={`grid grid-cols-[1fr_auto_auto_auto] items-center gap-3 px-4 py-3.5 rounded-2xl transition-colors duration-200 hover:bg-moss/5 group ${
        isEven ? 'bg-cream' : 'bg-cream/50'
      }`}
    >
      {/* Destination */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-moss/10 flex items-center justify-center flex-shrink-0">
          <Plane size={13} className="text-moss" />
        </div>
        <span className="font-medium text-charcoal text-sm">
          Abidjan <span className="text-charcoal/40 mx-1">→</span> {route.dest}
        </span>
      </div>

      {/* Aller simple */}
      <div className="text-right min-w-[90px]">
        <p className="font-bold text-charcoal text-sm">{route.simple}</p>
        <p className="text-charcoal/40 text-[10px] font-mono">XOF</p>
      </div>

      {/* Aller-retour */}
      <div className="text-right min-w-[90px]">
        {route.retour ? (
          <>
            <p className="font-bold text-moss text-sm">{route.retour}</p>
            <p className="text-charcoal/40 text-[10px] font-mono">XOF</p>
          </>
        ) : (
          <p className="text-charcoal/30 text-xs font-mono">—</p>
        )}
      </div>

      {/* CTA */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-clay text-cream text-xs px-3 py-1.5 rounded-full font-semibold whitespace-nowrap"
      >
        Réserver
        <ArrowRight size={11} />
      </a>
    </div>
  )
}

export default function FlightPrices() {
  const [tab, setTab] = useState('international')
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.prices-header', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.prices-header', start: 'top 85%' },
      })
      gsap.from('.prices-card', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.prices-card', start: 'top 82%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const routes = tab === 'international' ? FLIGHT_ROUTES.international : FLIGHT_ROUTES.domestic

  return (
    <section id="tarifs" ref={sectionRef} className="section-padding bg-charcoal px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="prices-header text-center mb-12">
          <span className="inline-block font-mono text-clay text-xs tracking-widest uppercase mb-4">
            Billetterie avion
          </span>
          <h2 className="font-serif italic text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Tarifs des billets{' '}
            <span className="text-clay">d'avion.</span>
          </h2>
          <p className="text-cream/55 text-lg max-w-xl mx-auto">
            Départ depuis Abidjan — Prix indicatifs en XOF. Voyagez en toute sérénité avec Salam Travels CI.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-cream/8 border border-cream/10 rounded-full p-1 gap-1">
            {[
              { key: 'international', label: '🌍 Vols internationaux' },
              { key: 'domestic', label: '🇨🇮 Vols intérieurs CI' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  tab === key
                    ? 'bg-clay text-cream shadow-md'
                    : 'text-cream/55 hover:text-cream/80'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Table card */}
        <div className="prices-card bg-cream/5 border border-cream/10 rounded-card overflow-hidden">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-3 px-4 py-3 border-b border-cream/10 bg-cream/5">
            <span className="text-cream/40 text-xs font-mono uppercase tracking-wider">Destination</span>
            <span className="text-cream/40 text-xs font-mono uppercase tracking-wider min-w-[90px] text-right">Aller simple</span>
            <span className="text-cream/40 text-xs font-mono uppercase tracking-wider min-w-[90px] text-right">Aller-retour</span>
            <span className="min-w-[68px]" />
          </div>

          {/* Rows */}
          <div className="divide-y divide-cream/5 p-2 flex flex-col gap-1">
            {routes.map((route, i) => (
              <RouteRow key={route.dest} route={route} isEven={i % 2 === 0} />
            ))}
          </div>
        </div>

        {/* Disclaimer + CTA */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-2 text-cream/35 text-xs font-mono max-w-sm">
            <Info size={13} className="flex-shrink-0 mt-0.5" />
            Les tarifs peuvent varier en fonction des dates de voyage et de la disponibilité des places.
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-clay text-cream px-6 py-3 rounded-full text-sm font-semibold btn-magnetic whitespace-nowrap"
          >
            <WhatsAppIcon />
            Réserver maintenant
          </a>
        </div>
      </div>
    </section>
  )
}
