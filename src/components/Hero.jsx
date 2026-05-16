import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { WHATSAPP_LINK } from '../constants'

const WhatsAppIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-tag', { y: 30, opacity: 0, duration: 0.7, delay: 0.3 })
        .from('.hero-label', { y: 25, opacity: 0, duration: 0.8 }, '-=0.3')
        .from('.hero-title', { y: 50, opacity: 0, duration: 1 }, '-=0.5')
        .from('.hero-subtitle', { y: 25, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.hero-cta-1', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero-cta-2', { y: 20, opacity: 0, duration: 0.6 }, '-=0.45')
        .from('.hero-stats', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="accueil"
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80)',
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-20 lg:pb-28 pt-28 text-center">
        {/* Tag badge — aligned right */}
        <div className="flex justify-end mb-6">
          <div className="hero-tag inline-flex items-center gap-2.5 bg-clay/25 border border-clay/40 text-cream px-4 py-2 rounded-full text-xs font-mono tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-clay animate-pulse inline-block" />
            Agence de voyage certifiée — Côte d'Ivoire
          </div>
        </div>

        {/* Pre-title */}
        <p className="hero-label font-sans text-2xl lg:text-3xl xl:text-4xl font-semibold tracking-tight mb-4 drop-shadow-lg">
          <span className="text-clay">Salam Travels CI</span>
          <span className="text-cream"> est votre</span>
        </p>

        {/* Main title */}
        <h1 className="hero-title font-serif italic text-cream leading-none mb-6">
          <span className="block text-5xl md:text-7xl lg:text-8xl xl:text-[7rem]">
            Compagnon
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl xl:text-[7rem] text-clay">
            de voyage.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-cream/65 text-base lg:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Billets d'avion, assistance visa, Oumra, séjours touristiques et voyages organisés :{' '}
          <strong className="text-cream/85 font-medium">
            nous vous accompagnons à chaque étape de votre projet.
          </strong>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <a
            href="#contact"
            className="hero-cta-1 inline-flex items-center justify-center gap-2 bg-clay text-cream px-8 py-4 rounded-full font-semibold text-base btn-magnetic shadow-lg"
          >
            Demander un devis
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta-2 inline-flex items-center justify-center gap-2 bg-cream/12 backdrop-blur-sm border border-cream/30 text-cream px-8 py-4 rounded-full font-semibold text-base btn-magnetic"
          >
            <WhatsAppIcon />
            Nous contacter sur WhatsApp
          </a>
        </div>

        {/* Stats */}
        <div className="hero-stats flex flex-wrap justify-center gap-8">
          {[
            { val: '500+', label: 'Clients satisfaits' },
            { val: '50+', label: 'Destinations' },
            { val: '5★', label: 'Service client' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif italic text-clay text-3xl leading-none">{stat.val}</p>
              <p className="text-cream/50 text-xs font-mono mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2 text-cream/40">
        <span className="font-mono text-xs rotate-90 tracking-widest">SCROLL</span>
        <div className="w-px h-12 bg-cream/20 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-1/2 bg-cream/60"
            style={{ animation: 'scrollLine 2s ease-in-out infinite' }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  )
}
