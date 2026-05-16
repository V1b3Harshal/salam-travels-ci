import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WHY_ITEMS } from '../constants'
import {
  HeartHandshake,
  MessageCircle,
  Shield,
  Clock,
  Wallet,
  Globe,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const iconMap = { HeartHandshake, MessageCircle, Shield, Clock, Wallet, Globe }

export default function Philosophy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-line', {
        y: 60,
        opacity: 0,
        stagger: 0.18,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.phil-text',
          start: 'top 75%',
        },
      })

      gsap.from('.why-card', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.why-grid',
          start: 'top 80%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef}>
      {/* Manifesto block */}
      <div className="relative overflow-hidden bg-moss py-24 lg:py-32 px-6">
        {/* Parallax texture */}
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-moss/60" />

        <div className="phil-text relative z-10 max-w-5xl mx-auto">
          <span className="phil-line block font-mono text-cream/40 text-xs tracking-widest uppercase mb-10">
            Notre philosophie
          </span>

          <p className="phil-line font-sans text-cream/55 text-xl lg:text-2xl mb-6 leading-relaxed">
            La plupart des agences se concentrent sur :{' '}
            <span className="text-cream/80">vendre un billet ou un séjour.</span>
          </p>

          <div className="phil-line">
            <p className="font-sans text-cream/55 text-xl lg:text-2xl mb-2">
              Nous, nous nous concentrons sur :
            </p>
            <p className="font-serif italic text-cream text-4xl md:text-6xl lg:text-7xl leading-tight">
              <em>l'accompagnement humain,</em>
              <br />
              <span className="text-clay">pas la transaction.</span>
            </p>
          </div>

          <p className="phil-line font-sans text-cream/50 text-base lg:text-lg max-w-2xl mt-10 leading-relaxed">
            Chaque client qui nous contacte reçoit un suivi réel, des conseils honnêtes
            et une présence à chaque étape — avant le voyage, pendant les démarches, jusqu'au retour.
          </p>
        </div>
      </div>

      {/* Why section */}
      <div className="section-padding bg-cream px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="font-mono text-clay text-xs tracking-widest uppercase">Pourquoi nous choisir</span>
            <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-3 leading-tight">
              Un accompagnement fiable pour{' '}
              <span className="text-clay">voyager l'esprit tranquille.</span>
            </h2>
          </div>

          <div className="why-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_ITEMS.map((item) => {
              const Icon = iconMap[item.icon]
              return (
                <div
                  key={item.title}
                  className="why-card card-surface p-6 flex gap-4 group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-11 h-11 rounded-2xl bg-moss/10 flex items-center justify-center flex-shrink-0 group-hover:bg-clay/10 transition-colors">
                    <Icon size={20} className="text-moss group-hover:text-clay transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1.5">{item.title}</h3>
                    <p className="text-charcoal/55 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
