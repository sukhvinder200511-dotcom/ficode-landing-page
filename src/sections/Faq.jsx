import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Plus } from 'lucide-react'
import { Heading, Section } from '../components/ui'

const questions = [
  ['What services does Ficode provide?', 'Ficode delivers bespoke software, web and mobile applications, AI solutions, cloud modernisation, API integration and digital transformation support.'],
  ['How does a project get started?', 'We begin by understanding your goals, users and existing technology. From there, the team agrees a practical scope and delivery plan with you.'],
  ['Can Ficode work with our existing systems?', 'Yes. Ficode can integrate applications and APIs, and help modernise existing platforms while taking your current systems and workflows into account.'],
  ['How long will our project take?', 'Timescales depend on the project scope, requirements and integrations. Ficode can provide a clearer estimate after discussing your needs and priorities.'],
  ['How does Ficode approach security and quality?', 'Ficode is ISO 9001 and ISO 27001 certified, and considers security and quality throughout delivery.'],
  ['Does support continue after launch?', 'Yes. Ficode offers ongoing support, maintenance and optimisation to help your solution continue to meet your needs.'],
  ['How can I discuss a project with Ficode?', 'Share your goals through the contact form and the team will get back to you within one business day.'],
]

export default function Faq() {
  const [active, setActive] = useState(0)

  return (
    <Section id="faq" className="bg-mist">
      <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-12">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-10 lg:sticky lg:top-24">
          <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=75" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink/90" />
          <div className="grad absolute -right-20 -top-20 size-64 rounded-full opacity-60 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <span className="grad grid size-14 place-items-center rounded-2xl"><MessageCircle aria-hidden="true" /></span>
            <Heading className="mt-8">Frequently asked questions</Heading>
            <p className="section-description mt-5 text-white/75">
              Find quick answers about our services, delivery process and ongoing support.
            </p>
            <a href="#contact" className="button-sweep button-sweep--light mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5">
              Contact Us<ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="space-y-3">
          {questions.map(([question, answer], i) => {
            const isOpen = i === active
            const answerId = `faq-answer-${i}`
            return (
              <div key={question} className={`rounded-2xl border bg-white transition ${isOpen ? 'border-blue/40 shadow-xl shadow-blue/10' : 'border-ink/10 hover:border-blue/30'}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setActive(isOpen ? -1 : i)}
                    className="button-no-sweep flex w-full items-center gap-4 p-4 text-left font-semibold sm:p-5">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-sm ${isOpen ? 'grad text-white' : 'bg-mist text-blue'}`} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">{question}</span>
                    <Plus size={20} aria-hidden="true" className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45 text-blue' : ''}`} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={answerId} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="section-description px-5 pb-5 text-ink/65 sm:pl-[4.75rem]">{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}