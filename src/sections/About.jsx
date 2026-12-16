import { Section, Heading, Reveal, Button } from '../components/ui'
import { teamPhoto } from '../data/content'

export default function About() {
  return (
    <Section id="about" className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <img src={teamPhoto} alt="Ficode technology team collaborating" width="1200" height="900" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] rounded-br-none object-cover" />
          <p className="grad absolute -bottom-5 right-0 rounded-2xl px-5 py-3 font-semibold text-white">AWS Select Tier Partner</p>
        </Reveal>
        <Reveal delay={0.15}>
          <Heading>A technology partner from first plan to long-term progress.</Heading>
          <p className="section-description my-6 text-ink/70">Ficode brings software engineering, cloud expertise and practical technical guidance together for organisations building new services or improving existing systems. Our UK-based team works alongside yours to plan, deliver and evolve solutions, supported by ISO 9001 and ISO 27001 certified practices.</p>
          <Button href="#contact" blueHover>Talk to our experts</Button>
        </Reveal>
      </div>
    </Section>
  )
}
