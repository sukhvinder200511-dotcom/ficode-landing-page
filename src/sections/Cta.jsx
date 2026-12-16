import { Reveal, Button } from '../components/ui'

export default function Cta() {
  return (
    <section className="bg-mist px-5 py-12 lg:py-16">
      <Reveal className="grad mx-auto max-w-6xl rounded-[2.5rem] px-6 py-14 text-center text-white lg:py-16">
        <h2 className="mx-auto max-w-3xl">Let’s Build Something Extraordinary Together.</h2>
        <p className="mx-auto my-6 max-w-xl text-lg">Have an idea, a challenge or a digital transformation goal? Let’s turn it into reality.</p>
        <Button href="#contact" light>Start Your Project</Button>
      </Reveal>
    </section>
  )
}
