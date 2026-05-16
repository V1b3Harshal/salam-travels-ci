import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { DESTINATIONS, WHATSAPP_LINK } from '../constants'

gsap.registerPlugin(ScrollTrigger)

export default function Destinations() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.dest-card', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.dest-grid', start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="destinations" ref={sectionRef} className="section-padding bg-moss px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-clay text-xs tracking-widest uppercase">Destinations</span>
          <h2 className="font-serif italic text-cream text-4xl md:text-5xl mt-3 leading-tight">
            Les destinations les plus{' '}
            <span className="text-clay">prisées par nos clients.</span>
          </h2>
          <p className="text-cream/55 text-lg max-w-xl mx-auto mt-4">
            De La Mecque à Paris, en passant par Dubaï et Istanbul — Salam Travels CI
            vous accompagne vers votre destination de rêve.
          </p>
        </div>

        <div className="dest-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DESTINATIONS.map((dest) => (
            <div
              key={dest.name}
              className="dest-card group relative rounded-card overflow-hidden h-72 cursor-pointer"
            >
              {/* Image */}
              <img
                src={dest.image}
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />

              {/* Tag */}
              <div className="absolute top-4 left-4">
                <span className="bg-cream/15 backdrop-blur-sm border border-cream/20 text-cream text-xs font-mono px-3 py-1 rounded-full">
                  {dest.tag}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-bold text-cream text-xl mb-1">{dest.name}</h3>
                <p className="text-cream/65 text-sm mb-4">{dest.description}</p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-clay/90 hover:bg-clay text-cream text-sm px-4 py-2 rounded-full font-medium transition-all duration-200 btn-magnetic opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                >
                  Demander un devis
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-cream/40 text-sm font-mono mb-4">Et bien d'autres destinations disponibles</p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-cream/25 text-cream px-7 py-3.5 rounded-full text-sm font-medium btn-magnetic hover:border-clay hover:text-clay transition-colors"
          >
            Me renseigner sur une destination
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
