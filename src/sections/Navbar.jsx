import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { nav, logoWhite } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1440] text-white">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 xl:px-0">
        <a href="#home"><img src={logoWhite} alt="Ficode" className="h-7 sm:h-8" /></a>
        <button className="text-white lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        {open && <button type="button" aria-label="Close menu" onClick={close} className="fixed inset-0 z-40 bg-ink/50 lg:hidden" />}
        <div className={`fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-sm flex-col bg-[#0b1440] p-6 shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:flex-row lg:items-center lg:p-0 lg:shadow-none ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <img src={logoWhite} alt="Ficode" className="h-7" />
            <button type="button" onClick={close} aria-label="Close menu" className="grid size-10 place-items-center rounded-full border border-white/15 text-white"><X size={22} /></button>
          </div>
          <ul className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
          {nav.map(([label, id]) => <li key={id}><a href={`#${id}`} onClick={close} className="font-medium text-white/90 hover:text-white">{label}</a></li>)}
          <li>
            <a href="tel:+448001026528" onClick={close} aria-label="Call Ficode at +44 800 102 6528"
              className=" grad inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 font-semibold text-white transition hover:bg-white/10">
              <Phone size={17} aria-hidden="true" />Call Us
            </a>
          </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}