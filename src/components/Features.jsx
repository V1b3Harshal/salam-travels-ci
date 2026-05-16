import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, FileCheck, Plane } from 'lucide-react'
import { WHATSAPP_LINK } from '../constants'

gsap.registerPlugin(ScrollTrigger)

/* ─── Card 1 : Mélangeur Diagnostique (Oumra) ─── */
function FeatureMixer() {
  const items = [
    { label: 'Accompagnement spirituel', desc: 'Guidance tout au long du pèlerinage', color: '#1B3580' },
    { label: 'Dossier administratif', desc: 'Constitution et suivi complet du dossier', color: '#E8A500' },
    { label: 'Suivi personnalisé', desc: 'Contact direct avant et pendant le voyage', color: '#1E88E5' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const id = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative h-40 mt-4">
      {stack.map((item, i) => (
        <div
          key={item.label}
          style={{
            position: 'absolute',
            inset: 0,
            transform: `translateY(${i * 10}px) scale(${1 - i * 0.04})`,
            zIndex: 3 - i,
            transition: 'all 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          className="bg-cream border border-moss/15 rounded-2xl p-4 shadow-sm flex items-center gap-3"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: item.color + '20' }}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
          </div>
          <div>
            <p className="font-semibold text-charcoal text-sm leading-tight">{item.label}</p>
            <p className="text-charcoal/50 text-xs mt-0.5">{item.desc}</p>
          </div>
          {i === 0 && (
            <div className="ml-auto flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-clay animate-pulse" />
              <span className="text-xs text-charcoal/40 font-mono">actif</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

/* ─── Card 2 : Machine à Ecrire Télémétrie (Visa) ─── */
function FeatureTypewriter() {
  const messages = [
    'Analyse du dossier en cours...',
    'Documents vérifiés ✓',
    'Demande soumise à l\'ambassade...',
    'Traitement en cours...',
    'Mise à jour du statut ✓',
    'Dossier validé ✓',
  ]
  const [displayText, setDisplayText] = useState('')
  const [msgIdx, setMsgIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = messages[msgIdx]
    if (!deleting && charIdx < current.length) {
      const t = setTimeout(() => {
        setDisplayText(current.slice(0, charIdx + 1))
        setCharIdx((c) => c + 1)
      }, 55)
      return () => clearTimeout(t)
    }
    if (!deleting && charIdx === current.length) {
      const t = setTimeout(() => setDeleting(true), 2000)
      return () => clearTimeout(t)
    }
    if (deleting && charIdx > 0) {
      const t = setTimeout(() => {
        setDisplayText(current.slice(0, charIdx - 1))
        setCharIdx((c) => c - 1)
      }, 28)
      return () => clearTimeout(t)
    }
    if (deleting && charIdx === 0) {
      setDeleting(false)
      setMsgIdx((m) => (m + 1) % messages.length)
    }
  }, [charIdx, deleting, msgIdx])

  return (
    <div className="mt-4 bg-charcoal rounded-2xl p-4 font-mono">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-clay animate-pulse" />
          <span className="text-cream/50 text-xs tracking-wider">FLUX EN DIRECT</span>
        </div>
        <span className="text-cream/30 text-xs">visa.tracker</span>
      </div>
      <div className="space-y-1.5">
        <div className="text-cream/30 text-xs">{'>'} Système connecté</div>
        <div className="text-green-400 text-sm min-h-[1.5rem]">
          {'>'} {displayText}
          <span className="inline-block w-0.5 h-3.5 bg-green-400 ml-0.5 animate-pulse align-middle" />
        </div>
      </div>
    </div>
  )
}

/* ─── Card 3 : Planificateur Protocole Curseur (Billetterie) ─── */
function FeaturePlanner() {
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
  const dates = Array.from({ length: 28 }, (_, i) => i + 1)
  const sequence = [4, 11, 16, 22, 8, 19, 27, 3]
  const [seqIdx, setSeqIdx] = useState(0)
  const [isClicking, setIsClicking] = useState(false)

  const activeDate = sequence[seqIdx]

  useEffect(() => {
    const id = setInterval(() => {
      setIsClicking(true)
      setTimeout(() => {
        setIsClicking(false)
        setSeqIdx((i) => (i + 1) % sequence.length)
      }, 400)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="mt-4 p-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-charcoal/60 font-mono text-xs">{new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</span>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-clay/40" />
          <div className="w-2 h-2 rounded-full bg-clay/40" />
          <div className="w-2 h-2 rounded-full bg-clay" />
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {days.map((d, i) => (
          <div key={i} className="text-center text-charcoal/40 text-xs font-mono py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-1">
        {dates.map((d) => (
          <div
            key={d}
            className={`aspect-square flex items-center justify-center rounded-xl text-xs transition-all duration-300 ${
              d === activeDate
                ? isClicking
                  ? 'bg-clay/80 text-cream scale-90'
                  : 'bg-clay text-cream scale-105 shadow-md'
                : d < activeDate
                ? 'text-charcoal/30'
                : 'text-charcoal/60 hover:bg-moss/8'
            }`}
          >
            {d}
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-charcoal/50 font-mono">Départ sélectionné</span>
        <span className="text-xs font-semibold text-clay">{activeDate} Mai 2026</span>
      </div>
    </div>
  )
}

/* ─── Main Features Section ─── */
export default function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.features-header', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.features-header', start: 'top 85%' },
      })
      gsap.from('.feature-card', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: '.features-grid', start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cards = [
    {
      icon: Star,
      tag: '01 — Oumra',
      title: 'Oumra organisée',
      desc: 'Préparez votre pèlerinage sereinement avec un accompagnement complet de A à Z.',
      interactive: <FeatureMixer />,
      cta: 'En savoir plus',
      href: '#oumra',
    },
    {
      icon: FileCheck,
      tag: '02 — Visa',
      title: 'Assistance visa',
      desc: 'Nous constituons et suivons votre dossier de visa selon les exigences de chaque ambassade.',
      interactive: <FeatureTypewriter />,
      cta: 'Demander ce service',
      href: '#contact',
    },
    {
      icon: Plane,
      tag: '03 — Billetterie',
      title: 'Billetterie avion',
      desc: 'Trouvez le meilleur billet selon votre budget, vos dates et votre itinéraire.',
      interactive: <FeaturePlanner />,
      cta: 'Réserver un billet',
      href: '#contact',
    },
  ]

  return (
    <section id="services" ref={sectionRef} className="bg-cream pt-24 lg:pt-32 pb-10 lg:pb-14">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="features-header text-center mb-16">
          <span className="inline-block font-mono text-clay text-xs tracking-widest uppercase mb-4">
            Nos services essentiels
          </span>
          <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Trois services,{' '}
            <span className="text-clay">une seule agence.</span>
          </h2>
          <p className="text-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Oumra, visa ou billet d'avion — Salam Travels CI prend en charge chaque aspect
            de votre projet de voyage avec sérieux et réactivité.
          </p>
        </div>

        {/* Cards grid */}
        <div className="features-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.tag}
                className="feature-card card-surface p-6 flex flex-col"
              >
                {/* Top */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-clay font-mono text-xs tracking-wider">{card.tag}</span>
                    <h3 className="font-bold text-charcoal text-xl mt-1">{card.title}</h3>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-moss/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-moss" />
                  </div>
                </div>

                <p className="text-charcoal/60 text-sm leading-relaxed mb-2">{card.desc}</p>

                {/* Interactive widget */}
                <div className="flex-1">{card.interactive}</div>

                {/* CTA */}
                <a
                  href={card.href}
                  className="mt-5 inline-flex items-center justify-center gap-2 bg-moss text-cream py-3 rounded-full text-sm font-semibold btn-magnetic"
                >
                  {card.cta}
                </a>
              </div>
            )
          })}
        </div>

        {/* All services link */}
        <div className="text-center mt-10">
          <p className="text-charcoal/50 text-sm">
            Et aussi :{' '}
            <span className="text-moss font-medium">
              séjours touristiques · réservation hôtel · voyages organisés · assurance voyage
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
