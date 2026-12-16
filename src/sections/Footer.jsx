import { Facebook, Instagram, Linkedin, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react'
import { logoWhite, nav, services } from '../data/content'

const social = [
  [Facebook, 'Facebook', 'https://www.facebook.com/FicodeTechnologies/'], [Twitter, 'X', 'https://x.com/ficodetech'],
  [Linkedin, 'LinkedIn', 'https://www.linkedin.com/company/ficode-technologies-limited'],
  [Instagram, 'Instagram', 'https://www.instagram.com/ficodetechnologieslimited/'], [Youtube, 'YouTube', 'https://www.youtube.com/@FicodeTechnologiesLimited'],
]

export default function Footer() {
  return (
    <footer className="bg-ink px-5 py-16 pb-4 text-white/75">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src={logoWhite} alt="Ficode" width="500" height="96" loading="lazy" className="h-8" />
          <p className="section-description mt-4">A UK technology partner for custom software, cloud modernisation and applied AI.</p>
          <div className="mt-5 flex gap-4">{social.map(([Icon, label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-white"><Icon size={20} /></a>)}</div>
        </div>
        <nav aria-label="Footer"><h3 className="mb-4 text-lg text-white">Quick links</h3>{nav.map(([l, id]) => <a key={id} href={`#${id}`} className="block py-1 hover:text-white">{l}</a>)}</nav>
        <div><h3 className="mb-4 text-lg text-white">Services</h3>{services.map((s) => <a key={s.title} href={s.href} target="_blank" rel="noreferrer" className="block py-1 hover:text-white">{s.title}</a>)}</div>
        <address className="not-italic">
          <h3 className="mb-4 text-lg text-white">Contact</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="mt-1 shrink-0 text-white" aria-hidden="true" />
              <span>Regus Business Centre, Fort Dunlop, Fort Pkwy, Birmingham, B24 9FD, UK</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-white" aria-hidden="true" />
              <a href="tel:+448001026528" className="hover:text-white">+44 800 102 6528</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-white" aria-hidden="true" />
              <a href="mailto:sales@ficode.com" className="hover:text-white">sales@ficode.com</a>
            </div>
          </div>
        </address>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-white/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Ficode Technologies Limited. Registered number 8762917.</p>
        <p>
          Designed by{' '}
          <a href="https://sukhvinder-portfolio-eosin.vercel.app/" target="\_blank" rel="noreferrer" className="font-medium text-white hover:text-blue">
            Sukhvinder Singh
          </a>
        </p>
      </div>
    </footer>
  )
}
