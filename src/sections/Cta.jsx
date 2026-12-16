import { Heading, Reveal, Button } from '../components/ui'

export default function Cta() {
  return (
    <section className="bg-white px-5 py-12 lg:py-16">
      <Reveal className="grad mx-auto max-w-6xl rounded-[2.5rem] px-6 py-14 text-center text-white lg:py-16">
        <Heading className="mx-auto max-w-3xl">Ready to move a technology idea forward?</Heading>
        <p className="section-description mx-auto my-6 max-w-xl">Tell us what you want to improve. We can help shape a practical next step, from early discovery to a delivery plan.</p>
        <Button href="#contact" light>Start Your Project</Button>
      </Reveal>
    </section>
  )
}
