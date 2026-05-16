import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../constants'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testi-card', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.testi-grid', start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="temoignages" ref={sectionRef} className="section-padding bg-cream px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-clay text-xs tracking-widest uppercase">Témoignages</span>
          <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-3 leading-tight">
            Ce que disent{' '}
            <span className="text-clay">nos clients.</span>
          </h2>
          <p className="text-charcoal/55 text-lg max-w-xl mx-auto mt-4">
            Des retours honnêtes de personnes qui ont voyagé avec Salam Travels CI.
          </p>
        </div>

        <div className="testi-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="testi-card card-surface p-7 flex flex-col gap-5 hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-clay text-clay" />
                ))}
              </div>

              {/* Service badge */}
              <span className="inline-block bg-moss/10 text-moss text-xs font-mono px-3 py-1 rounded-full w-fit">
                {t.service}
              </span>

              {/* Quote */}
              <blockquote className="text-charcoal/70 text-sm leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-moss/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                  <p className="text-charcoal/40 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
