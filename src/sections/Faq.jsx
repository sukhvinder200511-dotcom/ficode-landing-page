import { useState } from 'react'
import { CircleHelp, MessageCircle, Minus, Plus } from 'lucide-react'
import { Section } from '../components/ui'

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
    <Section id="faq" className="bg-white">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.65fr] lg:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h2 className="max-w-sm">
            Frequently asked questions
          </h2>
          <div className="relative mt-8 h-36 w-36" aria-hidden="true">
            <MessageCircle size={86} strokeWidth={1.5} className="absolute left-0 top-0 text-blue" />
            <span className="grad absolute bottom-0 right-0 grid size-[4.5rem] place-items-center rounded-full text-white shadow-lg shadow-blue/20">
              <CircleHelp size={38} strokeWidth={1.8} />
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-6 text-ink/65">
            Find quick answers about our services, delivery process and ongoing support.
          </p>
        </div>

        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {questions.map(([question, answer], i) => {
            const isOpen = i === active
            const answerId = `faq-answer-${i}`
            return (
              <div key={question} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setActive(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-5 py-4 text-left font-semibold transition hover:text-blue sm:py-5"
                  >
                    <span>{question}</span>
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors ${isOpen ? 'border-ink bg-ink text-white' : 'border-ink/25 text-ink'}`}>
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <p id={answerId} className="max-w-3xl pb-5 pr-12 leading-6 text-ink/65">
                    {answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
