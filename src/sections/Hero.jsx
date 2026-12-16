import { motion } from 'framer-motion'
import { Code2, Database, Bot, Cloud } from 'lucide-react'
import { Button } from '../components/ui'

const nodes = [[Code2, 'Software', 'left-4 top-6'], [Database, 'Data', 'right-4 top-12'], [Bot, 'AI', 'left-8 bottom-10'], [Cloud, 'Cloud', 'right-6 bottom-4']]

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden bg-mist px-5 pb-12 pt-10 lg:pb-20 lg:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-6xl">Build technology that moves your business forward.</h1>
          <p className="mt-6 max-w-xl text-lg text-ink/70">Turn complex requirements into useful digital products with custom software, modern cloud platforms and carefully applied AI. Our team works with yours from planning through delivery and ongoing improvement.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#services">Explore Our Services</Button>
            <Button href="#contact" light>Let’s Discuss Your Project</Button>
          </div>
        </motion.div>
        <div className="[perspective:1200px]" role="img" aria-label="Software, data, AI and cloud connected through one Ficode platform">
          <motion.div initial={{ opacity: 0, rotateY: -25 }} animate={{ opacity: 1, rotateY: -8, rotateX: 5 }} transition={{ duration: 1.1 }}
            className="relative h-96 rounded-3xl bg-ink shadow-2xl shadow-violet/30">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M20 15 L50 50 L80 22 M22 82 L50 50 L78 88" fill="none" stroke="#7b8cff" strokeWidth=".5" strokeDasharray="2 2" />
            </svg>
            <div className="grad absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-sans text-2xl font-bold text-white ring-[18px] ring-white/5">Ficode</div>
            {nodes.map(([Icon, label, pos], i) => (
              <motion.div key={label} animate={{ y: [0, -10, 0] }} transition={{ duration: 4, delay: i * 0.6, repeat: Infinity }}
                className={`absolute ${pos} flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur`}>
                <Icon size={20} aria-hidden="true" />{label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}