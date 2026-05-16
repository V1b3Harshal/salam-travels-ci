import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '../constants'

gsap.registerPlugin(ScrollTrigger)

const points = [
  'Conseils pratiques avant le départ (tenue, documents, vaccins)',
  'Assistance à la constitution du dossier de voyage',
  'Orientation sur les lieux saints de La Mecque et Médine',
  'Suivi personnalisé et disponibilité via WhatsApp',
  'Informations sur les conditions et démarches en vigueur',
  'Accompagnement humain, sans promesses irréalistes',
]

export default function Oumra() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.oumra-text > *', {
        x: -40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.oumra-text', start: 'top 78%' },
      })
      gsap.from('.oumra-image', {
        x: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.oumra-image', start: 'top 78%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="oumra" ref={sectionRef} className="section-padding bg-cream px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div className="oumra-text">
            <span className="font-mono text-clay text-xs tracking-widest uppercase">
              Service Oumra
            </span>

            <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl leading-tight mt-3 mb-5">
              Préparez votre Oumra{' '}
              <span className="text-clay">avec un accompagnement sérieux.</span>
            </h2>

            <p className="text-charcoal/65 text-lg leading-relaxed mb-8">
              La Oumra est un voyage spirituel qui mérite une préparation soignée.
              Salam Travels CI vous accompagne dans toutes vos démarches avec sérieux,
              transparence et respect de votre parcours.
            </p>

            <ul className="flex flex-col gap-3 mb-8">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-moss flex-shrink-0 mt-0.5" />
                  <span className="text-charcoal/70 text-sm leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>

            {/* Disclaimer */}
            <div className="bg-moss/8 border border-moss/15 rounded-2xl p-4 mb-8">
              <p className="text-charcoal/60 text-sm leading-relaxed">
                <span className="font-semibold text-moss">Important :</span>{' '}
                Nous vous accompagnons dans la préparation de votre dossier selon les conditions
                en vigueur. Nous ne promettons pas de visa garanti — nous assurons un
                accompagnement sérieux et transparent.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-moss text-cream px-7 py-4 rounded-full font-semibold text-sm btn-magnetic"
              >
                Recevoir les informations Oumra
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 border border-moss/30 text-moss px-7 py-4 rounded-full font-semibold text-sm btn-magnetic hover:border-clay hover:text-clay transition-colors"
              >
                Parler à un conseiller
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="oumra-image relative">
            <div className="rounded-card-lg overflow-hidden aspect-[4/5] relative">
              <img
                src="https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=800&q=80"
                alt="La Mecque - Oumra"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1582434774985-2df748862c0d?auto=format&fit=crop&w=800&q=80'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-moss/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 card-surface p-4 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-clay/15 rounded-xl flex items-center justify-center">
                  <span className="text-xl">🕌</span>
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">Oumra organisée</p>
                  <p className="text-charcoal/50 text-xs">Accompagnement complet</p>
                </div>
              </div>
            </div>

            {/* Stat badge */}
            <div className="absolute -top-4 -right-4 bg-moss text-cream p-4 rounded-2xl shadow-xl">
              <p className="font-serif italic text-3xl text-clay leading-none">100%</p>
              <p className="text-cream/70 text-xs mt-0.5 font-mono">accompagné</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
