import { motion, useReducedMotion } from 'framer-motion'
import { Code2, Database, Bot, Cloud } from 'lucide-react'
import { Button } from '../components/ui'

const VIDEO_SRC = '/videos/hero.mp4'

const layers = [
  { icon: Code2, name: 'Software', note: 'Web and mobile products, APIs' },
  { icon: Database, name: 'Data', note: 'Pipelines, storage, reporting' },
  { icon: Bot, name: 'AI', note: 'Assistants and automation where they fit' },
  { icon: Cloud, name: 'Cloud', note: 'Secure, scalable infrastructure' },
]

const phases = ['Plan', 'Build', 'Ship', 'Improve']

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative isolate overflow-hidden bg-ink px-5 pb-16 pt-12 text-white lg:pb-24 lg:pt-20">
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#172655] via-ink to-[#211747]" aria-hidden="true">
        {!reduce && (
          <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata">
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}
      </div>
      {/* Overlay keeps text readable on any footage: darker on the copy side */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Copy */}
        <div>
          <h1 className="max-w-2xl text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Build technology that moves your business forward.
          </h1>
          <p className="section-description mt-7 max-w-xl text-white/80">
            Turn complex requirements into useful digital products with custom software, modern cloud
            platforms and carefully applied AI. Our team works with yours from planning through delivery
            and ongoing improvement.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#services">Explore Our Services</Button>
            <Button href="#contact" light>Let’s Discuss Your Project</Button>
          </div>
        </div>

        {/* Visual: one platform, four layers, one signal passing through them */}
        <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-7">
          <p className="mb-5 text-sm font-medium text-white/70">One platform, built in layers</p>

          <ul className="relative flex flex-col gap-3" aria-label="Ficode capabilities: software, data, AI and cloud">
            <span aria-hidden="true" className="absolute bottom-[38px] left-[38px] top-[38px] w-px bg-white/25">
              {!reduce && (
                <motion.span
                  className="grad absolute -left-[3px] size-[7px] -translate-y-1/2 rounded-full"
                  animate={{ top: ['0%', '100%'] }}
                  transition={{ duration: 3.6, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.8 }}
                />
              )}
            </span>

            {layers.map(({ icon: Icon, name, note }, i) => (
              <motion.li
                key={name}
                initial={reduce ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 * i }}
                className="relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-xl bg-white text-ink">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold">{name}</span>
                  <span className="section-description block text-white/70">{note}</span>
                </span>
              </motion.li>
            ))}
          </ul>

          <ol className="mt-6 flex items-center justify-between gap-2 border-t border-white/15 pt-5 text-sm" aria-label="How we work">
            {phases.map((p, i) => (
              <li key={p} className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-white/15 text-xs font-semibold">
                  {i + 1}
                </span>
                <span className="font-medium text-white/90">{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}