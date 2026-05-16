import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '../constants'

gsap.registerPlugin(ScrollTrigger)

const WhatsAppIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function FinalCTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.final-cta-inner > *', {
        y: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.final-cta-inner', start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-padding bg-cream px-6">
      <div className="max-w-4xl mx-auto">
        <div className="final-cta-inner bg-moss rounded-card-lg p-12 lg:p-16 text-center relative overflow-hidden">
          {/* Background texture */}
          <div
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=60)',
            }}
          />
          <div className="relative z-10">
            <span className="font-mono text-clay text-xs tracking-widest uppercase">
              On s'occupe de tout
            </span>

            <h2 className="font-serif italic text-cream text-4xl md:text-5xl lg:text-6xl mt-4 mb-5 leading-tight">
              Prêt à organiser votre{' '}
              <span className="text-clay">prochain voyage ?</span>
            </h2>

            <p className="text-cream/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Contactez Salam Travels CI dès maintenant et recevez une proposition
              adaptée à votre destination, votre budget et votre calendrier.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-clay text-cream px-8 py-4 rounded-full font-semibold text-base btn-magnetic shadow-lg"
              >
                <WhatsAppIcon />
                Parler à un conseiller WhatsApp
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-cream/30 text-cream px-8 py-4 rounded-full font-semibold text-base btn-magnetic hover:border-clay hover:text-clay transition-colors"
              >
                Remplir le formulaire
                <ArrowRight size={18} />
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-cream/15">
              {['Réponse rapide', 'Devis gratuit', 'Sans engagement', 'Disponible sur WhatsApp'].map((label) => (
                <div key={label} className="flex items-center gap-2 text-cream/50 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-clay" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
