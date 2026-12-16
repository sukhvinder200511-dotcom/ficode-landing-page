import { Crown, Layers, Handshake, Users } from 'lucide-react'
import { Section, Reveal, Counter } from '../components/ui'

const items = [
  [Crown, 10, 'Years of Experience', 'Over a decade of delivering software for startups and enterprises.'],
  [Layers, 10000, 'Projects Delivered', 'Digital platforms built to solve real business challenges.'],
  [Handshake, 200, 'Trusted Customers', 'Long-term partnerships built on clear communication and reliable delivery.'],
  [Users, 200, 'Technology Professionals', 'Developers, solution architects and consultants working as one team.'],
]

export default function Stats() {
  return (
    <Section id="stats" className="bg-mist">
      <h2>
        A decade of experience, a skilled technology team and a commitment to building solutions that create lasting value.
      </h2>
      <ul className="mt-10 grid grid-cols-2 gap-y-8 lg:mt-12 lg:grid-cols-4 lg:divide-x lg:divide-ink/10">
        {items.map(([Icon, value, label, text], i) => (
          <li key={label} className="px-2 text-center sm:px-6">
            <Reveal delay={i * 0.1}>
              <span className="mx-auto grid size-14 place-items-center rounded-xl border border-blue/15 bg-blue/10 text-blue"><Icon aria-hidden="true" /></span>
              <p className="mt-5 font-sans text-3xl font-medium sm:text-4xl"><Counter to={value} /></p>
              <p className="font-medium">{label}</p>
              <p className="mx-auto mt-4 max-w-40 text-sm text-ink/60 sm:max-w-52">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}