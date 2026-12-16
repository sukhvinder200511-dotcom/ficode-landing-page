import { Section, Heading, Reveal } from '../components/ui'
import { strengths } from '../data/content'

const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`
// Same order as `strengths` in data/content.js: team, network, client meeting, security, planning, support
const images = ['1600880292203-757bb62b4baf', '1451187580459-43490279c0fa', '1556761175-b413da4baf72', '1550751827-4bd374c3f58b', '1531403009284-440f080d1e12', '1534536281715-e28d76689b4d'].map(img)
const layout = ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2']

export default function WhyUs() {
  return (
    <Section id="why" className="bg-mist">
      <Heading>A trusted partner for complex technology work.</Heading>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {strengths.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 0.07} className={`group relative flex min-h-56 flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-ink p-7 text-white ${layout[i]}`}>
            <img src={images[i]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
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