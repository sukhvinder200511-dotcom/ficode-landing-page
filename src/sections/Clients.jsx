import { Heading } from '../components/ui'

const awards = [
  ['AWS', 'Select Tier Services Partner', '/images/badges/aws-partner.svg', 'https://partners.amazonaws.com/partners/001aq00000HBJDdAAP/Ficode%20Technologies%20Limited'],
  ['OpenAI', 'Partner', '/images/badges/openai-partner.svg', 'https://www.ficode.com/wp-content/uploads/2026/10/OpenAI-Partner-Certificate.pdf'],
  ['Cyber Essentials', 'Certified', '/images/badges/cyber-essentials.svg', 'https://www.ficode.com/wp-content/uploads/2026/08/Cyber-Essentials-Certificate.pdf'],
  ['ISO', 'ISO 9001 and ISO 27001 certified', '/images/badges/iso-certifications.svg', 'https://www.ficode.com/wp-content/uploads/2026/06/ISO-9001_2015_-ISO-27001_2013.pdf'],
  ['Greater Birmingham', 'Chambers of Commerce', '/images/badges/greater-birmingham-chamber.svg', 'https://www.greaterbirminghamchambers.com/'],
  ['Clutch', 'Listed company profile', '/images/badges/clutch.svg', 'https://clutch.co/profile/ficode-technologies'],
  ['GoodFirms', 'Listed company profile', '/images/badges/goodfirms.svg', 'https://www.goodfirms.co/company/ficode'],
]

const Laurel = ({ flip }) => (
  <svg viewBox="0 0 30 70" className={`hidden h-20 w-9 shrink-0 fill-amber-400 sm:block ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 8 + Math.abs(i - 2.5) * 3
      const y = 8 + i * 10.5
      return <ellipse key={i} cx={x} cy={y} rx="3" ry="7" transform={`rotate(-35 ${x} ${y})`} />
    })}
  </svg>
)

export default function Clients() {
  return (
    <section aria-labelledby="trusted-title" className="overflow-hidden bg-white px-5 py-12 lg:py-16">
      <div className="flex items-center justify-center gap-4">
        <Laurel />
        <Heading id="trusted-title" className="text-center">Recognised standards.<br />Trusted partnerships.</Heading>
        <Laurel flip />
      </div>
      <p className="section-description mx-auto mt-4 max-w-2xl text-center text-ink/65">Our alliances, certifications and industry recognition reflect a consistent focus on secure, dependable technology delivery.</p>

      <div className="marquee-viewport mx-auto mt-8 max-w-6xl" role="region" aria-label="Ficode partners and certifications" tabIndex={0}>
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-label={copy === 0 ? 'Partners and certifications' : undefined} aria-hidden={copy === 1}
              className="flex shrink-0 gap-2 py-1 pr-0">
              {awards.map(([name, detail, path, href]) => (
                <li key={name} className="w-48 shrink-0">
                  {copy === 0 ? (
                    <a href={href} target="_blank" rel="noreferrer" className="block h-28 w-48 rounded-2xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(36,83,255,0.35)]">
                      <img src={path} alt={`${name}: ${detail}`} width="192" height="112" loading="lazy" className="block h-full w-full object-contain" />
                    </a>
                  ) : (
                    <div aria-hidden="true" className="h-28 w-48 rounded-2xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(36,83,255,0.35)]">
                      <img src={path} alt="" width="192" height="112" loading="lazy" className="block h-full w-full object-contain" />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}