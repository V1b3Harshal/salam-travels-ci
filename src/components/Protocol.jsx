import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ─── SVG Animation 1 : Geometric Pattern ─── */
function GeometricAnim() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none">
      <g style={{ transformOrigin: '100px 100px', animation: 'spin 20s linear infinite' }}>
        <circle cx="100" cy="100" r="80" stroke="#F4F8FF" strokeWidth="1" strokeDasharray="8 4" />
        <circle cx="100" cy="100" r="55" stroke="#E8A500" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="100" cy="100" r="30" stroke="#F4F8FF" strokeWidth="1" />
        <line x1="20" y1="100" x2="180" y2="100" stroke="#F4F8FF" strokeWidth="0.5" opacity="0.4" />
        <line x1="100" y1="20" x2="100" y2="180" stroke="#F4F8FF" strokeWidth="0.5" opacity="0.4" />
        <polygon points="100,30 140,80 100,130 60,80" stroke="#E8A500" strokeWidth="1" fill="none" />
      </g>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </svg>
  )
}

/* ─── SVG Animation 2 : Laser Scanner ─── */
function LaserAnim() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none">
      {/* Grid of dots */}
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={20 + col * 24}
            cy={20 + row * 24}
            r="2"
            fill="#F4F8FF"
            opacity="0.5"
          />
        ))
      )}
      {/* Laser line */}
      <rect
        x="10"
        y="0"
        width="180"
        height="3"
        fill="#E8A500"
        opacity="0.8"
        style={{ animation: 'laserScan 3s ease-in-out infinite' }}
      />
      <style>{`
        @keyframes laserScan {
          0% { transform: translateY(10px); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { transform: translateY(190px); opacity: 0; }
        }
      `}</style>
    </svg>
  )
}

/* ─── SVG Animation 3 : ECG Wave ─── */
function WaveAnim() {
  return (
    <svg viewBox="0 0 200 100" className="w-full opacity-20" fill="none">
      <path
        d="M0,50 L30,50 L40,20 L50,80 L60,50 L80,50 L90,10 L100,90 L110,50 L130,50 L140,30 L150,70 L160,50 L200,50"
        stroke="#E8A500"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="400"
        strokeDashoffset="400"
        style={{ animation: 'wave 2.5s ease-in-out infinite' }}
      />
      <line x1="0" y1="50" x2="200" y2="50" stroke="#F4F8FF" strokeWidth="0.5" opacity="0.3" />
      <style>{`
        @keyframes wave {
          0% { stroke-dashoffset: 400; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { stroke-dashoffset: -400; opacity: 0; }
        }
      `}</style>
    </svg>
  )
}

const steps = [
  {
    num: '01',
    title: 'Choisissez votre service',
    desc: 'Sélectionnez parmi nos services : Oumra, assistance visa, billet d\'avion, séjour touristique ou voyage organisé.',
    anim: <GeometricAnim />,
    bg: '#1B3580',
    accent: '#E8A500',
  },
  {
    num: '02',
    title: 'Envoyez votre demande',
    desc: 'Remplissez notre formulaire de contact ou écrivez-nous directement sur WhatsApp. Nous vous répondons rapidement.',
    anim: <LaserAnim />,
    bg: '#0C1A3D',
    accent: '#E8A500',
  },
  {
    num: '03',
    title: 'Voyagez sereinement',
    desc: 'Salam Travels CI vous accompagne à chaque étape : constitution du dossier, réservations, conseils pratiques jusqu\'au départ.',
    anim: <WaveAnim />,
    bg: '#0D2A60',
    accent: '#E8A500',
  },
]

export default function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')

      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.92,
            filter: 'blur(6px)',
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top 85%',
              end: 'top top',
              scrub: true,
            },
          })
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="comment-ca-marche" className="bg-cream">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-8 text-center">
        <span className="font-mono text-clay text-xs tracking-widest uppercase">Processus</span>
        <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-3 leading-tight">
          Comment ça marche ?
        </h2>
        <p className="text-charcoal/55 text-lg mt-4 max-w-xl mx-auto">
          Trois étapes simples pour partir sereinement avec Salam Travels CI.
        </p>
      </div>

      <div ref={containerRef}>
        {steps.map((step, i) => (
          <div
            key={step.num}
            className="protocol-card sticky top-0 min-h-screen flex items-center justify-center px-6 py-20"
            style={{ backgroundColor: step.bg }}
          >
            <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text side */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-5xl font-bold opacity-25 text-cream leading-none">
                    {step.num}
                  </span>
                  <div className="h-px flex-1 bg-cream/20" />
                </div>
                <h3 className="font-serif italic text-cream text-4xl md:text-5xl leading-tight mb-6">
                  {step.title}
                </h3>
                <p className="text-cream/60 text-lg leading-relaxed max-w-md">
                  {step.desc}
                </p>
                <div
                  className="inline-flex items-center gap-2 mt-8 px-4 py-2 rounded-full border text-sm font-mono"
                  style={{ borderColor: step.accent + '50', color: step.accent }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: step.accent }} />
                  Étape {step.num}
                </div>
              </div>

              {/* Animation side */}
              <div className="hidden lg:flex items-center justify-center">
                <div className="w-64 h-64">{step.anim}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
