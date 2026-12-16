import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const up = 'https://www.ficode.com/wp-content/uploads/'
const awards = [
  ['AWS', 'Select Tier Services Partner', '2026/05/aws-partner-v2.svg'],
  ['OpenAI', 'Partner', '2026/10/certification-07.svg'],
  ['ISO', 'ISO 9001 and ISO 27001 certified', '2025/08/Certification-05.svg'],
  ['Cyber Essentials', 'Certified', '2025/08/Certification-01.svg'],
  ['Clutch', 'Listed company profile', '2025/08/Certification-02.svg'],
  ['GoodFirms', 'Listed company profile', '2025/08/Certification-03.svg'],
  ['Greater Birmingham', 'Chambers of Commerce', '2025/08/Certification-04.svg'],
]

const Laurel = ({ flip }) => (
  <svg viewBox="0 0 30 70" className={`hidden h-20 w-9 shrink-0 fill-amber-400 sm:block ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 8 + Math.abs(i - 2.5) * 3
      const y = 8 + i * 10.5
      return <ellipse key={i} cx={x} cy={y} rx="3" ry="7" transform={`rotate(-35 ${x} ${y})`} />
    })}
  </svg>
)

export default function Clients() {
  const track = useRef(null)
  const scroll = (direction) => track.current.scrollBy({ left: direction * 224, behavior: 'smooth' })
  const arrow = 'absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-blue bg-white text-blue transition hover:bg-blue hover:text-white'

  return (
    <section aria-labelledby="trusted-title" className="overflow-hidden bg-white px-5 py-12 lg:py-16">
      <div className="flex items-center justify-center gap-4">
        <Laurel />
        <h2 id="trusted-title" className="text-center">Recognised and certified.<br />Trusted by businesses.</h2>
        <Laurel flip />
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center text-ink/65">Our partnerships and certifications reflect a commitment to secure, reliable delivery.</p>

      <div className="relative mx-auto mt-8 max-w-6xl">
        <button onClick={() => scroll(-1)} aria-label="Previous badges" className={`${arrow} left-0`}><ChevronLeft size={20} /></button>
        <ul ref={track} className="mx-12 flex snap-x snap-mandatory gap-4 overflow-x-auto py-1 [scrollbar-width:none]">
          {awards.map(([name, detail, path]) => (
            <li key={name} className="flex w-52 shrink-0 snap-start flex-col items-center py-2 transition hover:-translate-y-1">
              <img src={up + path} alt={`${name}: ${detail}`} loading="lazy" className="h-28 w-48 object-contain" />
            </li>
          ))}
        </ul>
        <button onClick={() => scroll(1)} aria-label="Next badges" className={`${arrow} right-0`}><ChevronRight size={20} /></button>
      </div>
    </section>
  )
}