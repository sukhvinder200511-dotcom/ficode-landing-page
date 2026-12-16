import { Crown, Layers, Handshake, Users } from 'lucide-react'
import { Section, Heading, Reveal, Counter } from '../components/ui'

const items = [
  [Layers, 1000, 'Projects Delivered', 'Software and digital platforms delivered across a range of industries.'],
  [Handshake, 200, 'Trusted Customers', 'Organisations that have chosen Ficode to support their technology goals.'],
  [Users, 140, 'Technology Professionals', 'Developers, architects and consultants across delivery teams.'],
  [Crown, 10, 'Years of Experience', 'A decade of helping organisations adapt through technology.'],
]

export default function Stats() {
  return (
    <Section id="stats" className="bg-mist">
      <Heading className="max-w-3xl text-2xl leading-tight sm:text-3xl lg:text-4xl">
        A proven team and a decade of experience for complex technology work.
      </Heading>
      <p className="section-description mt-4 max-w-2xl text-ink/65">
        Our track record, trusted partnerships and experienced team help businesses solve technology challenges with confidence.
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-4 lg:mt-10 lg:grid-cols-4 lg:gap-5">
        {items.map(([Icon, value, label, text], i) => (
          <li key={label} className="rounded-2xl border border-ink/5 bg-white p-4 text-center shadow-sm sm:p-6">
            <Reveal delay={i * 0.1}>
              <span className="mx-auto grid size-14 place-items-center rounded-xl border border-blue/15 bg-blue/10 text-blue"><Icon aria-hidden="true" /></span>
              <p className="mt-5 font-sans text-3xl font-bold sm:text-4xl"><Counter to={value} /></p>
              <p className="font-medium">{label}</p>
              <p className="section-description mx-auto mt-4 max-w-full text-ink/60 sm:max-w-52">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}