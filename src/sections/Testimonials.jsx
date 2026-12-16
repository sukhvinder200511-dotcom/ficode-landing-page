import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { Section, Heading } from '../components/ui'
import { feedback } from '../data/content'

const placeholderAvatars = {
  'Claire White': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
  'Dave Lapsley': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80',
  'Mark Coulson': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
  'Chris Lunn': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
}

export default function Testimonials() {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  const scrollTo = (index) => {
    const next = (index + feedback.length) % feedback.length
    const card = track.current?.children[next]
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    setActive(next)
  }

  return (
    <Section id="testimonials" className="bg-mist">
      <div className="relative flex items-end justify-between gap-4">
        <Heading className="mx-auto text-center">What clients value in a technology partner</Heading>
        <div className="hidden gap-3 sm:flex lg:hidden">
          <button type="button" onClick={() => scrollTo(active - 1)} aria-label="Previous testimonial"
            className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-blue hover:text-blue">
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => scrollTo(active + 1)} aria-label="Next testimonial"
            className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-blue hover:text-blue">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="relative mt-8">
        <button type="button" onClick={() => scrollTo(active - 1)} aria-label="Previous testimonial"
          className="absolute left-0 top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-ink/15 bg-white text-ink shadow-md transition hover:border-blue hover:text-blue lg:grid">
          <ArrowLeft size={18} />
        </button>
        <div ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-14">
          {feedback.map(([person, firm, summary]) => (
            <article key={person} className="group flex min-h-[19rem] w-[86%] shrink-0 snap-start flex-col rounded-[2rem] bg-white p-6 text-ink transition-colors duration-300 hover:bg-[#0b1440] hover:text-white sm:w-[48%] lg:w-[calc((100%-40px)/3)] lg:p-7">
              <Quote size={44} fill="none" className="mb-5 text-violet/25 transition-colors group-hover:text-violet/70" strokeWidth={3} aria-hidden="true" />
              <blockquote className="flex-1 font-sans text-base font-bold leading-[1.35] sm:text-lg">
                “{summary}”
              </blockquote>
              <footer className="mt-6 flex items-center gap-4 border-t border-ink/10 pt-5 transition-colors group-hover:border-white/20">
                <img src={placeholderAvatars[person]} alt="" loading="lazy" className="size-12 shrink-0 rounded-full object-cover" />
                <div>
                  <cite className="block font-bold not-italic">{person}</cite>
                  <p className="mt-1 text-sm text-ink/60 transition-colors group-hover:text-white/70">{firm}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
        <button type="button" onClick={() => scrollTo(active + 1)} aria-label="Next testimonial"
          className="absolute right-0 top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-ink/15 bg-white text-ink shadow-md transition hover:border-blue hover:text-blue lg:grid">
          <ArrowRight size={18} />
        </button>
      </div>
    </Section>
  )
}