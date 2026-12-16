import { ArrowRight, Check, CircleX } from 'lucide-react'
import { Heading, Reveal } from '../components/ui'

const commonChallenges = [
  'Technology decisions disconnected from business goals',
  'Unclear scope and shifting priorities',
  'Limited visibility during development',
  'Security and scalability considered too late',
  'Support that ends at launch',
]

const ficodeApproach = [
  ['Business-first planning', 'Solutions shaped around your goals and operational needs.'],
  ['A joined-up technology team', 'Developers, architects and consultants working together.'],
  ['Clear, collaborative delivery', 'Regular communication from first idea through launch.'],
  ['Security built into the process', 'ISO 9001 and ISO 27001 certified delivery.'],
  ['Partnership beyond launch', 'Ongoing support as your products and needs evolve.'],
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-mist px-5 pb-16 pt-20 lg:pb-20 lg:pt-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 grid items-end gap-6 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <Heading className="mx-auto max-w-xl lg:mx-0">
              A better way to build technology.
            </Heading>
          </div>
          <p className="section-description mx-auto max-w-md text-center font-medium text-ink/70 lg:mx-0 lg:justify-self-end lg:text-left">
            See how a business-focused, collaborative partnership can make complex software and cloud projects easier to deliver.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative grid gap-5 lg:grid-cols-2">
          <div className="w-full max-w-2xl justify-self-center rounded-[2rem] border border-ink/5 bg-white p-6 shadow-sm sm:p-8 lg:py-9">
            <h3 className="border-b border-ink/10 pb-5 text-xl font-bold">Common project challenges</h3>
            <ul className="divide-y divide-ink/10">
              {commonChallenges.map((challenge) => (
                <li key={challenge} className="section-description flex items-center gap-3 py-4 text-ink/70">
                  <CircleX size={19} className="shrink-0 text-ink/35" aria-hidden="true" />
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          <span className="relative z-10 mx-auto -my-6 grid size-12 justify-self-center place-items-center rounded-full border-4 border-white bg-white text-xs font-extrabold text-ink shadow-lg lg:absolute lg:left-1/2 lg:top-1/2 lg:mx-0 lg:my-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
            VS
          </span>

          <div className="relative w-full max-w-2xl justify-self-center rounded-[2rem] bg-ink p-6 text-white shadow-xl shadow-ink/15 sm:p-8 lg:py-9">
            <h3 className="border-b border-white/15 pb-5 text-xl font-bold">The Ficode approach</h3>
            <ul className="divide-y divide-white/15">
              {ficodeApproach.map(([title, text]) => (
                <li key={title} className="flex gap-3 py-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full grad text-white">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-bold">{title}</h4>
                    <p className="section-description mt-1 text-white/70">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex justify-center">
          <a href="#contact" className="button-sweep button-sweep--primary grad group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue/30">
            Discuss your project
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
