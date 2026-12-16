const up = 'https://www.ficode.com/wp-content/uploads/'
const awards = [
  ['AWS', 'Select Tier Services Partner', '2026/05/aws-partner-v2.svg'],
  ['OpenAI', 'Partner', '2026/10/certification-07.svg'],
  ['ISO', 'ISO 9001 and ISO 27001 certified', '2025/08/Certification-05.svg'],
  ['Cyber Essentials', 'Certified', '2025/08/Certification-01.svg'],
  ['Clutch', 'Listed company profile', '2025/08/Certification-02.svg'],
  ['GoodFirms', 'Listed company profile', '2025/08/Certification-03.svg'],
  ['Greater Birmingham', 'Chambers of Commerce', '2025/08/Certification-04.svg'],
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
        <h2 id="trusted-title" className="text-center">Recognised standards.<br />Trusted partnerships.</h2>
        <Laurel flip />
      </div>
      <p className="section-description mx-auto mt-4 max-w-2xl text-center text-ink/65">Our alliances, certifications and industry recognition reflect a consistent focus on secure, dependable technology delivery.</p>

      <div className="marquee-viewport mx-auto mt-8 max-w-6xl" role="region" aria-label="Ficode partners and certifications" tabIndex={0}>
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-label={copy === 0 ? 'Partners and certifications' : undefined} aria-hidden={copy === 1}
              className="flex shrink-0 gap-4 py-1 pr-4">
              {awards.map(([name, detail, path]) => (
                <li key={name} className="flex w-52 shrink-0 flex-col items-center rounded-2xl bg-white py-2 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue/10">
                  <img src={up + path} alt={`${name}: ${detail}`} loading="lazy" className="h-28 w-48 object-contain" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}