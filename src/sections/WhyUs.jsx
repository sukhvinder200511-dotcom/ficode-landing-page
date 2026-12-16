import { Section, Heading, Reveal } from '../components/ui'
import { strengths } from '../data/content'

// Same order as `strengths` in data/content.js: team, network, client meeting, security, planning, support
const images = [
  '/images/photos/team-collaboration.webp',
  '/images/photos/cloud-infrastructure.webp',
  '/images/photos/client-meeting.webp',
  '/images/photos/cybersecurity.webp',
  '/images/photos/project-planning.webp',
  '/images/photos/technical-support.webp',
]
const layout = ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2']

export default function WhyUs() {
  return (
    <Section id="why" className="bg-mist">
      <Heading>A trusted partner for complex technology work.</Heading>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {strengths.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 0.07} className={`group relative flex min-h-56 flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-ink p-7 text-white ${layout[i]}`}>
            <img src={images[i]} alt="" width="1200" height="900" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className={`absolute inset-0 bg-gradient-to-t ${i === 0 ? 'from-violet/95 via-blue/75 to-blue/20' : 'from-ink via-ink/80 to-ink/40'}`} />
            <Icon size={i === 0 ? 48 : 30} className="relative" aria-hidden="true" />
            <div className="relative">
              <h3 className={`font-bold ${i === 0 ? 'text-3xl' : 'text-xl'}`}>{title}</h3>
              <p className="section-description mt-2 text-white/90">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}