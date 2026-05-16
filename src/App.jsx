import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import VisaCountries from './components/VisaCountries'
import FlightPrices from './components/FlightPrices'
import Philosophy from './components/Philosophy'
import Protocol from './components/Protocol'
import Offers from './components/Offers'
import Destinations from './components/Destinations'
import Oumra from './components/Oumra'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

/* ─── Global noise texture overlay ─── */
const NoiseOverlay = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    style={{
      position: 'fixed',
      top: '-50%',
      left: '-50%',
      width: '200%',
      height: '200%',
      pointerEvents: 'none',
      opacity: 0.04,
      zIndex: 9998,
    }}
    aria-hidden="true"
  >
    <filter id="noise-filter">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.9"
        numOctaves="4"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise-filter)" />
  </svg>
)

export default function App() {
  return (
    <div className="font-sans bg-cream text-charcoal overflow-x-hidden">
      <NoiseOverlay />
      <FloatingWhatsApp />
      <Navbar />

      <main>
        <Hero />
        <Features />
        <VisaCountries />
        <FlightPrices />
        <Philosophy />
        <Protocol />
        <Offers />
        <Destinations />
        <Oumra />
        <Testimonials />
        <ContactForm />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}
