import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, FileText, ArrowRight } from 'lucide-react'
import { VISA_COUNTRIES, WHATSAPP_LINK } from '../constants'

gsap.registerPlugin(ScrollTrigger)

export default function VisaCountries() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.visa-header', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.visa-header', start: 'top 85%' },
      })
      gsap.from('.visa-card', {
        y: 50,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.visa-grid', start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="visa" ref={sectionRef} className="bg-cream px-6 pt-10 lg:pt-14 pb-24 lg:pb-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="visa-header text-center mb-14">
          <span className="inline-block font-mono text-clay text-xs tracking-widest uppercase mb-4">
            Assistance visa
          </span>
          <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Votre visa,{' '}
            <span className="text-clay">notre expertise.</span>
          </h2>
          <p className="text-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Visa football, travail ou tourisme — nous constituons et suivons votre dossier
            jusqu'à l'obtention. Délai de traitement : <strong className="text-moss">30 jours</strong>.
          </p>
        </div>

        {/* Cards */}
        <div className="visa-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {VISA_COUNTRIES.map((v) => (
            <div
              key={v.country}
              className="visa-card card-surface rounded-card p-6 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Flag + Country */}
              <div className="flex items-center gap-3">
                <span className="text-5xl leading-none">{v.flag}</span>
                <div>
                  <h3 className="font-bold text-charcoal text-xl leading-tight">{v.country}</h3>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {v.types.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: v.color + '18', color: v.color }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="h-px bg-moss/10" />

              {/* Délai */}
              <div className="flex items-center gap-2 text-sm text-charcoal/60">
                <Clock size={15} className="text-clay flex-shrink-0" />
                <span>Délai de traitement : <strong className="text-charcoal">{v.delay}</strong></span>
              </div>

              {/* Documents */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-charcoal/40 uppercase tracking-wider mb-2">
                  <FileText size={12} />
                  Documents requis
                </div>
                <ul className="flex flex-col gap-1">
                  {v.docs.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-charcoal/65">
                      <span className="w-1.5 h-1.5 rounded-full bg-clay flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 bg-moss text-cream py-2.5 rounded-full text-sm font-semibold btn-magnetic"
              >
                Demander ce visa
                <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-14 pb-10">
          <p className="text-charcoal/40 text-sm font-mono">
            D'autres destinations disponibles — contactez-nous pour votre pays cible
          </p>
        </div>
      </div>
    </section>
  )
}
