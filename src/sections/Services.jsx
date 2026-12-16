import { ArrowRight, Bot, Code2, CloudCog, RefreshCw } from 'lucide-react'
import { Section, Heading, Reveal } from '../components/ui'

const imagePaths = {
  '1485827404703-89b55fcc595e': '/images/photos/ai-automation.webp',
  '1498050108023-c5249f4df085': '/images/photos/software-development.webp',
  '1451187580459-43490279c0fa': '/images/photos/cloud-infrastructure.webp',
  '1519389950473-47ba0277781c': '/images/photos/digital-transformation.webp',
}
const img = (id) => imagePaths[id]
const url = (path) => `https://www.ficode.com/${path}`

const groups = [
  { title: 'AI & Automation', icon: Bot, image: img('1485827404703-89b55fcc595e'), path: 'ai-development',
    text: 'Apply AI and automation to reduce repetitive work and support better decisions.',
    links: [['AI Consulting', 'services/ai-consulting-development-services'], ['AI Development', 'ai-development'], ['OpenAI Development', 'technology/openai-development-services/'], ['LangChain Development', 'technology/langchain-development-services/']] },
  { title: 'Software Development', icon: Code2, image: img('1498050108023-c5249f4df085'), path: 'software-development',
    text: 'Create web, mobile and SaaS products around your users and workflows.',
    links: [['Bespoke Software', 'services/bespoke-software-development-company'], ['Web Development', 'services/web-development'], ['Mobile App Development', 'services/mobile-app-development'], ['SaaS Development', 'services/saas-development-services']] },
  { title: 'Data & Cloud Technologies', icon: CloudCog, image: img('1451187580459-43490279c0fa'), path: 'cloud-computing',
    text: 'Build secure cloud and data foundations for reliable, scalable services.',
    links: [['AWS Cloud Modernisation', 'aws'], ['Cloud Migration', 'services/cloud-migration-services'], ['Data Engineering', 'services/data-engineering-services'], ['Cloud Security', 'services/cloud-security-services']] },
  { title: 'Digital Transformation', icon: RefreshCw, image: img('1519389950473-47ba0277781c'), path: 'digital-transformation',
    text: 'Connect systems and modernise operations in practical stages.',
    links: [['API Integration', 'api-integration'], ['System Integration', 'services/system-integration-services'], ['Application Modernisation', 'services/application-modernisation-services'], ['Solution Architecture', 'services/solution-architecture-services']] },
]

export default function Services() {
  return (
    <Section id="services" className="bg-white">
      <Heading className="mx-auto text-center">From business challenges to working technology</Heading>
      <p className="section-description mx-auto mt-5 max-w-2xl text-center text-ink/70">Bring software, cloud and AI expertise together to improve existing operations or create new digital services.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {groups.map(({ title, icon: Icon, image, path, text, links }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-lg shadow-ink/5 transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue/15">
              <div className="relative h-48 overflow-hidden bg-ink">
                <img src={image} alt="" width="700" height="400" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute bottom-3 left-4 grid size-11 place-items-center rounded-xl bg-white text-blue shadow"><Icon size={22} aria-hidden="true" /></span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="section-description mt-2 text-ink/65">{text}</p>
                <ul className="mt-3 divide-y divide-ink/10">
                  {links.map(([label, slug]) => (
                    <li key={label}><a href={url(slug)} target="_blank" rel="noreferrer" className="block py-3 text-sm font-medium transition hover:translate-x-1 hover:text-blue">{label}</a></li>
                  ))}
                </ul>
                <a href={url(path)} target="_blank" rel="noreferrer" aria-label={`Explore more about ${title}`} className="mt-auto inline-flex items-center gap-2 pt-4 font-semibold text-blue">Explore More<ArrowRight size={16} aria-hidden="true" /></a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}