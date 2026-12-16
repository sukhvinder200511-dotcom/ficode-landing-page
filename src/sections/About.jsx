import { Section, Heading, Reveal, Button } from '../components/ui'
import { teamPhoto } from '../data/content'

export default function About() {
  return (
    <Section id="about" className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <img src={teamPhoto} alt="Ficode technology team collaborating" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] rounded-br-none object-cover" />
          <p className="grad absolute -bottom-5 right-0 rounded-2xl px-5 py-3 font-semibold text-white">AWS Select Tier Partner</p>
        </Reveal>
        <Reveal delay={0.15}>
          <Heading>Technology That Moves Businesses Forward.</Heading>
          <p className="my-6 text-lg text-ink/70">Ficode is a UK-based, ISO 9001 and ISO 27001 certified technology company. Our developers, solution architects and consultants build bespoke software, guide digital transformation and give clear technology advice, from first idea to long-term support.</p>
          <Button href="#contact">Talk to our experts</Button>
        </Reveal>
      </div>
    </Section>
  )
}
