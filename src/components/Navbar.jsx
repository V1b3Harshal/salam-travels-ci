import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, WHATSAPP_LINK } from '../constants'

const WhatsAppIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Desktop Pill Navbar */}
      <nav
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden lg:flex items-center gap-3 px-5 py-2.5 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-xl border border-moss/20 shadow-lg rounded-full'
            : 'bg-charcoal/30 backdrop-blur-md border border-cream/20 rounded-full'
        }`}
      >
        {/* Logo + Brand */}
        <a
          href="#accueil"
          className="flex items-center gap-3 px-3 py-1.5 rounded-full transition-colors duration-300"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.jpg`}
            alt="Salam Travels CI"
            className={`w-14 h-14 rounded-full object-cover ring-2 flex-shrink-0 transition-all duration-300 ${
              scrolled ? 'ring-moss/30' : 'ring-cream/40'
            }`}
          />
          <div className="flex flex-col items-center leading-none">
            <span className={`text-base font-bold tracking-tight whitespace-nowrap transition-colors duration-300 ${scrolled ? 'text-moss' : 'text-cream'}`}>
              Salam Travels
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase mt-0.5 text-clay">
              Côte d'Ivoire
            </span>
          </div>
        </a>

        <div className={`w-px h-6 mx-1 ${scrolled ? 'bg-moss/20' : 'bg-cream/30'}`} />

        {/* Links */}
        {NAV_LINKS.slice(0, 5).map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 link-lift ${
              scrolled
                ? 'text-charcoal/70 hover:text-moss hover:bg-moss/8'
                : 'text-cream/80 hover:text-cream hover:bg-cream/10'
            }`}
          >
            {link.label}
          </a>
        ))}

        {/* WhatsApp CTA */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-clay text-cream px-5 py-2.5 rounded-full text-sm font-semibold btn-magnetic ml-1"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </nav>

      {/* Mobile Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 lg:hidden flex items-center justify-between px-5 py-3 transition-all duration-300 ${
          scrolled || menuOpen ? 'bg-cream shadow-md' : 'bg-charcoal/30 backdrop-blur-md'
        }`}
      >
        <a
          href="#accueil"
          className="flex items-center gap-3 transition-colors"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.jpg`}
            alt="Salam Travels CI"
            className={`w-12 h-12 rounded-full object-cover ring-2 flex-shrink-0 transition-all duration-300 ${
              scrolled || menuOpen ? 'ring-moss/30' : 'ring-cream/40'
            }`}
          />
          <div className="flex flex-col items-center leading-none">
            <span className={`text-sm font-bold tracking-tight whitespace-nowrap transition-colors duration-300 ${scrolled || menuOpen ? 'text-moss' : 'text-cream'}`}>
              Salam Travels
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase mt-0.5 text-clay">
              Côte d'Ivoire
            </span>
          </div>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`p-2 rounded-full transition-colors ${
            scrolled || menuOpen ? 'text-moss' : 'text-cream'
          }`}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-charcoal/40 transition-opacity duration-300 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMenuOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-cream shadow-2xl transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="pt-20 pb-8 px-6 flex flex-col h-full">
            <div className="flex flex-col gap-1 mb-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl text-charcoal/80 font-medium hover:bg-moss/8 hover:text-moss transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-moss text-cream px-6 py-3.5 rounded-full font-semibold btn-magnetic"
              >
                Demander un devis
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-clay text-cream px-6 py-3.5 rounded-full font-semibold btn-magnetic"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
