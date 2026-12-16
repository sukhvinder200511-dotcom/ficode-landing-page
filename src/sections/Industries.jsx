import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Section, Heading, Button } from '../components/ui'
import { industries } from '../data/content'

// Mirrors the section copy: "different users, systems and constraints".
const adapts = [
  ['Users', 'Interfaces designed around the people who actually use them.'],
  ['Systems', 'Integration with the tools and data you already run.'],
  ['Constraints', 'Built to meet your compliance, security and scale needs.'],
]

const STEP_VH = 50 // scroll distance per industry, in viewport heights

export default function Industries() {
  const n = industries.length
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const tabs = useRef([])
  const track = useRef(null)
  const [ActiveIcon, activeName] = industries[active]

  // 0 when the pinned area starts, 1 when the last industry is done
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return
    setActive(Math.min(n - 1, Math.max(0, Math.floor(p * n))))
  })

  // Clicking or arrow keys scroll the page to that industry's step
  const goTo = (i) => {
    setActive(i)
    if (!window.matchMedia('(min-width: 1024px)').matches) return
    const el = track.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const distance = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.5) / n) * distance, behavior: 'auto' })
  }

  const onKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % n
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + n) % n
    if (next !== null) {
      e.preventDefault()
      goTo(next)
      tabs.current[next]?.focus()
    }
  }

  return (
    <Section id="industries" className="bg-white">
      {/* Heading scrolls away normally; only the explorer below is pinned */}
      <Heading>Technology shaped for your industry.</Heading>
      <p className="section-description mt-4 max-w-2xl text-ink/70">
        Every sector has different users, systems and constraints. We adapt the solution to the
        environment it needs to serve.
      </p>

      {/* Tall desktop track: the explorer stays pinned while this scrolls past */}
      <div ref={track} className="industry-scroll-track mt-4 lg:mt-0" style={{ '--industry-scroll-height': `${100 + n * STEP_VH}vh` }}>
        <div className="flex h-auto items-start pt-0 lg:sticky lg:top-0 lg:h-screen lg:items-center lg:pb-6 lg:pt-24">
          <div className="grid w-full gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            {/* Industry selector: chips on mobile, large type list on desktop */}
            <div
              role="tablist"
              aria-label="Industries"
              onKeyDown={onKeyDown}
              className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {industries.map(([Icon, name], i) => {
                const on = i === active
                return (
                  <button
                    key={name}
                    ref={(el) => (tabs.current[i] = el)}
                    role="tab"
                    id={`industry-tab-${i}`}
                    aria-selected={on}
                    aria-controls="industry-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => goTo(i)}
                    className={`button-no-sweep relative flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet lg:px-5 lg:py-3 ${
                      on ? 'border-transparent text-ink' : 'border-ink/10 text-ink/50 hover:border-violet/30 hover:text-ink'
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="industry-active"
                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                        className="absolute inset-0 rounded-2xl bg-violet/10 ring-1 ring-violet/30"
                        aria-hidden="true"
                      />
                    )}
                    <Icon size={20} className={`relative shrink-0 ${on ? 'text-violet' : ''}`} aria-hidden="true" />
                    <span className="relative whitespace-nowrap text-lg font-semibold lg:text-2xl">{name}</span>
                  </button>
                )
              })}
            </div>

            {/* Detail panel */}
            <div
              role="tabpanel"
              id="industry-panel"
              aria-labelledby={`industry-tab-${active}`}
              className="relative overflow-hidden rounded-3xl border border-ink/10 bg-mist p-6 sm:p-8 lg:min-h-[22rem]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeName}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="grad grid size-12 place-items-center rounded-xl text-white shadow-md shadow-violet/25">
                    <ActiveIcon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{activeName}</h3>
                  <p className="mt-2 max-w-lg text-lg text-ink/70">
                    Software, data and AI shaped for the way this sector actually works.
                  </p>

                  <dl className="mt-7 grid gap-5 sm:grid-cols-3">
                    {adapts.map(([term, text]) => (
                      <div key={term} className="border-t border-ink/15 pt-3">
                        <dt className="font-semibold text-ink">{term}</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-ink/65">{text}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-7">
                    <Button href="#contact">Discuss your project</Button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Scroll progress through all industries */}
              <motion.div
                aria-hidden="true"
                style={{ scaleX: scrollYProgress }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left bg-violet"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}