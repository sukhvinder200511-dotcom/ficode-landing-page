import { MotionConfig } from 'framer-motion'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Clients from './sections/Clients'
import Stats from './sections/Stats'
import About from './sections/About'
import Services from './sections/Services'
import WhyUs from './sections/WhyUs'
import Tech from './sections/Tech'
import Work from './sections/Work'
import Process from './sections/Process'
import Industries from './sections/Industries'
import Testimonials from './sections/Testimonials'
import Cta from './sections/Cta'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import Philosophy from './sections/Philosophy'
import Faq from './sections/Faq'
import { Phone } from 'lucide-react'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white font-sans text-ink antialiased">
        <Navbar />
        <main>
          <Hero />
          <Clients />
          <Stats />
          <About />
          <Philosophy />
          <Services />
          <WhyUs />
          <Tech />
          <Work />
          <Process />
          <Industries />
          <Testimonials />
    
        

          <Contact />
                <Faq />
                  <Cta />
        </main>
        <Footer />
        <a
          href="tel:+448001026528"
          aria-label="Call Ficode"
          className="button-sweep button-sweep--primary grad fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full text-white shadow-xl shadow-ink/30 transition hover:-translate-y-1"
        >
          <Phone size={24} aria-hidden="true" />
        </a>
      </div>
    </MotionConfig>
  )
}