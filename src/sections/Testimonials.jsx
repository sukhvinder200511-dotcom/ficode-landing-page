import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { Section, Heading } from '../components/ui'
import { feedback } from '../data/content'

const placeholderAvatars = {
  'Claire White': '/images/photos/testimonial-claire.webp',
  'Dave Lapsley': '/images/photos/testimonial-dave.webp',
  'Mark Coulson': '/images/photos/testimonial-mark.webp',
  'Chris Lunn': '/images/photos/testimonial-chris.webp',
}

const arrow = 'button-sweep size-11 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-blue hover:text-blue'

export default function Testimonials() {
  const track = useRef(null)

  const slide = (direction) => {
    const el = track.current
    const step = el.firstElementChild.offsetWidth + 20
    const end = el.scrollWidth - el.clientWidth
    let left = el.scrollLeft + direction * step
    if (direction > 0 && el.scrollLeft >= end - 5) left = 0
    if (direction < 0 && el.scrollLeft <= 5) left = end
    el.scrollTo({ left, behavior: 'smooth' })
  }

  return (
    <Section id="testimonials" className="bg-[#f3f5ff]">
      <Heading className="mx-auto text-center">What clients value in a technology partner</Heading>

      <div className="relative mt-8">
        <button type="button" onClick={() => slide(-1)} aria-label="Previous testimonial"
          className={`${arrow} absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 shadow-md lg:grid`}>
          <ArrowLeft size={18} />
        </button>

        <div ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-14">
          {feedback.map(([person, firm, summary]) => (
            <article key={person} className="group flex min-h-[19rem] w-[86%] shrink-0 snap-start flex-col rounded-[2rem] bg-white p-6 text-ink transition-colors duration-300 hover:bg-ink hover:text-white sm:w-[48%] lg:w-[calc((100%-40px)/3)] lg:p-7">
              <Quote size={44} className="mb-5 text-violet/25 transition-colors group-hover:text-violet/70" strokeWidth={3} aria-hidden="true" />
              <p className="section-description flex-1 font-sans font-bold">{summary}</p>
              <footer className="mt-6 flex items-center gap-4 border-t border-ink/10 pt-5 transition-colors group-hover:border-white/20">
                <img src={placeholderAvatars[person]} alt="" width="48" height="48" loading="lazy" className="size-12 shrink-0 rounded-full object-cover" />
                <div>
                  <cite className="block font-bold not-italic">{person}</cite>
                  <p className="mt-1 text-sm text-ink/60 transition-colors group-hover:text-white/70">{firm}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>

        <button type="button" onClick={() => slide(1)} aria-label="Next testimonial"
          className={`${arrow} absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 shadow-md lg:grid`}>
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-3 lg:hidden">
        <button type="button" onClick={() => slide(-1)} aria-label="Previous testimonial" className={`${arrow} grid`}><ArrowLeft size={18} /></button>
        <button type="button" onClick={() => slide(1)} aria-label="Next testimonial" className={`${arrow} grid`}><ArrowRight size={18} /></button>
      </div>
    </Section>
  )
}