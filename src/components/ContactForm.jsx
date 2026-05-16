import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Send, CheckCircle } from 'lucide-react'
import { WHATSAPP_NUMBER, WHATSAPP_MSG } from '../constants'

gsap.registerPlugin(ScrollTrigger)

const SERVICES_LIST = [
  'Oumra',
  'Assistance visa',
  'Billet d\'avion',
  'Séjour touristique',
  'Réservation hôtel',
  'Voyage organisé',
  'Autre',
]

const Field = ({ label, required, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-charcoal/70 text-sm font-medium">
      {label} {required && <span className="text-clay">*</span>}
    </label>
    {children}
  </div>
)

const inputClass =
  'w-full bg-cream border border-moss/20 rounded-2xl px-4 py-3 text-charcoal text-sm placeholder:text-charcoal/35 focus:outline-none focus:border-moss focus:ring-2 focus:ring-moss/15 transition-all'

export default function ContactForm() {
  const sectionRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    nom: '',
    telephone: '',
    email: '',
    service: '',
    destination: '',
    date: '',
    voyageurs: '',
    budget: '',
    message: '',
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.form-inner', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.form-inner', start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Build WhatsApp message from form data
    const msg = encodeURIComponent(
      `Bonjour Salam Travels CI,\n\n` +
      `Nom : ${form.nom}\n` +
      `Téléphone : ${form.telephone}\n` +
      `Email : ${form.email}\n` +
      `Service souhaité : ${form.service}\n` +
      `Destination : ${form.destination}\n` +
      `Date prévue : ${form.date}\n` +
      `Nombre de voyageurs : ${form.voyageurs}\n` +
      `Budget estimé : ${form.budget}\n` +
      `Message : ${form.message}\n\n` +
      `Je souhaite obtenir des informations et un devis personnalisé.`
    )

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank')
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="section-padding bg-moss/5 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-clay text-xs tracking-widest uppercase">Formulaire</span>
          <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-3 leading-tight">
            Décrivez votre{' '}
            <span className="text-clay">projet de voyage.</span>
          </h2>
          <p className="text-charcoal/55 text-lg max-w-xl mx-auto mt-4">
            Remplissez ce formulaire et Salam Travels CI vous contactera rapidement
            avec une proposition adaptée à votre demande.
          </p>
        </div>

        <div className="form-inner card-surface p-8 lg:p-10">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-moss/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={32} className="text-moss" />
              </div>
              <h3 className="font-bold text-charcoal text-2xl mb-3">Demande envoyée !</h3>
              <p className="text-charcoal/60 leading-relaxed max-w-sm mx-auto">
                Merci pour votre demande. L'équipe Salam Travels CI vous contactera
                rapidement via WhatsApp ou email.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-clay text-sm font-medium underline-offset-2 hover:underline"
              >
                Envoyer une autre demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Nom complet" required>
                <input
                  type="text"
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  placeholder="Votre nom et prénom"
                  required
                  className={inputClass}
                />
              </Field>

              <Field label="Téléphone / WhatsApp" required>
                <input
                  type="tel"
                  name="telephone"
                  value={form.telephone}
                  onChange={handleChange}
                  placeholder="+225 07 XX XX XX XX"
                  required
                  className={inputClass}
                />
              </Field>

              <Field label="Email">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className={inputClass}
                />
              </Field>

              <Field label="Service souhaité" required>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Choisir un service</option>
                  {SERVICES_LIST.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <Field label="Destination">
                <input
                  type="text"
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  placeholder="Ex : Arabie Saoudite, Dubaï, France..."
                  className={inputClass}
                />
              </Field>

              <Field label="Date prévue du voyage">
                <input
                  type="text"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  placeholder="Ex : Juillet 2026"
                  className={inputClass}
                />
              </Field>

              <Field label="Nombre de voyageurs">
                <input
                  type="text"
                  name="voyageurs"
                  value={form.voyageurs}
                  onChange={handleChange}
                  placeholder="Ex : 1 adulte, 2 enfants"
                  className={inputClass}
                />
              </Field>

              <Field label="Budget estimé">
                <input
                  type="text"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="Ex : 300 000 FCFA"
                  className={inputClass}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field label="Message ou précisions supplémentaires">
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Dites-nous tout ce qui peut nous aider à préparer votre voyage..."
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-clay text-cream py-4 rounded-full font-semibold text-base btn-magnetic"
                >
                  <Send size={18} />
                  Envoyer ma demande
                </button>
                <p className="text-center text-charcoal/40 text-xs mt-3">
                  Votre demande sera transmise via WhatsApp · Réponse rapide garantie
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
