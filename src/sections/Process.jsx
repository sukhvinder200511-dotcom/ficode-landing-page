import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import { Section, Heading } from '../components/ui'
import { steps } from '../data/content'

const imagePaths = {
  '1552664730-d307ca884978': '/images/photos/process-discovery.webp',
  '1581291518857-4e27b48ff24e': '/images/photos/process-design.webp',
  '1498050108023-c5249f4df085': '/images/photos/software-development.webp',
  '1522071820081-009f0129c71c': '/images/photos/teamwork.webp',
  '1519389950473-47ba0277781c': '/images/photos/digital-transformation.webp',
}

const img = (id) => imagePaths[id]
// Same order as `steps` in data/content.js
const details = [
  [img('1552664730-d307ca884978'), ['Workshops', 'Objectives', 'Roadmap']],
  [img('1581291518857-4e27b48ff24e'), ['Architecture', 'Prototypes', 'User testing']],
  [img('1498050108023-c5249f4df085'), ['Engineering', 'Integration', 'QA testing']],
  [img('1522071820081-009f0129c71c'), ['Deployment', 'Training', 'Adoption']],
  [img('1519389950473-47ba0277781c'), ['Maintenance', 'Optimisation', '24/7 support']],
]

export default function Process() {
  const [active, setActive] = useState(0)

  return (
    <Section id="process" className="bg-ink text-white">
      <Heading>A clear path from discovery to ongoing improvement.</Heading>
      <ol className="mt-12 flex flex-col gap-4 lg:h-[36rem] lg:flex-row">
        {steps.map(([title, text], i) => {
          const open = i === active
          const [image, tags] = details[i]
          const number = String(i + 1).padStart(2, '0')
          return (
            <li key={title} onMouseEnter={() => setActive(i)}
              className={`relative min-w-0 overflow-hidden rounded-[2rem] bg-blue/20 transition-all duration-500 ease-out motion-reduce:transition-none lg:basis-0 ${open ? 'min-h-[30rem] lg:grow-[6]' : 'min-h-24 lg:grow'}`}>
              <img src={image} alt="" width="1800" height="1200" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-t from-ink via-ink/60 ${open ? 'to-transparent' : 'to-ink/50'}`} />
              <span className={`absolute left-5 top-5 grid size-14 place-items-center rounded-full font-sans text-xl font-bold lg:left-1/2 lg:size-16 ${open ? 'grad lg:left-7 lg:top-7' : 'bg-white/15 backdrop-blur lg:-translate-x-1/2 lg:top-7'}`}>{number}</span>

              {open ? (
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                  <h3 className="text-3xl font-bold sm:text-5xl">{title}</h3>
                  <p className="section-description my-4 max-w-md text-white/85">{text}</p>
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li key={tag} className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm backdrop-blur"><Check size={14} aria-hidden="true" />{tag}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <button onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-label={`Show step ${number}: ${title}`}
                  className="absolute inset-0 flex items-center justify-between gap-4 bg-ink/40 pl-24 pr-5 text-left lg:flex-col lg:justify-end lg:gap-5 lg:px-0 lg:pb-8 lg:pt-28">
                  <span className="font-sans text-lg font-semibold lg:rotate-180 lg:whitespace-nowrap lg:text-xl lg:tracking-wide lg:[writing-mode:vertical-rl]">{title}</span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40"><Plus size={20} aria-hidden="true" /></span>
                </button>
              )}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}