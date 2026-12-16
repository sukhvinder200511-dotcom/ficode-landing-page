import { motion } from 'framer-motion'
import { Section, Heading } from '../components/ui'
import { industries } from '../data/content'

export default function Industries() {
  return (
    <Section id="industries" className="bg-white">
      <Heading>Technology shaped for your industry.</Heading>
      <p className="mt-5 max-w-2xl text-lg text-ink/70">Every sector has different users, systems and constraints. We adapt the solution to the environment it needs to serve.</p>
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:mt-12 lg:grid-cols-3">
        {industries.map(([Icon, name]) => (
          <motion.li key={name} whileHover={{ y: -6 }} className="rounded-3xl rounded-tr-none border border-ink/10 p-6 hover:border-violet hover:shadow-xl hover:shadow-violet/10">
            <Icon size={34} className="text-violet" aria-hidden="true" /><h3 className="mt-8 text-xl font-bold">{name}</h3>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}
