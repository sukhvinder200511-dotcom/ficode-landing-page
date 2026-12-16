import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Section, Heading } from '../components/ui'

const imagePaths = {
  '1576091160399-112ba8d25d1d': '/images/photos/clinical-imaging.webp',
  '1460925895917-afdab827c52f': '/images/photos/revenue-platform.webp',
  '1451187580459-43490279c0fa': '/images/photos/cloud-infrastructure.webp',
  '1485827404703-89b55fcc595e': '/images/photos/ai-automation.webp',
  '1486406146926-c627a92ad1ab': '/images/photos/smart-building.webp',
  '1522071820081-009f0129c71c': '/images/photos/teamwork.webp',
}
const img = (id) => imagePaths[id]
const page = (slug = '') => `https://www.ficode.com/our-work/${slug}`

const work = [
  { badge: 'HC', category: 'Healthcare Technology', title: 'Clinical imaging workflow', image: img('1576091160399-112ba8d25d1d'), tags: ['DICOM studies', 'Surgical measurement', 'PDF reports'],
    text: 'Case management, imaging, implant templating and reporting connected in one veterinary orthopaedic planning platform.', result: 'One workflow from case intake to clinical report.', href: page('connecting-dicom-imaging-surgical-measurement-and-reporting-in-one-clinical-workflow') },
  { badge: 'DP', category: 'Digital Platforms', title: 'Connected revenue control', image: img('1460925895917-afdab827c52f'), tags: ['Quotes and invoices', 'Payments', 'Reporting'],
    text: 'Client, project, billing and expense workflows joined up for a multi-location service business.', result: 'A clearer route from completed work to collected revenue.', href: page('from-fragmented-billing-administration-to-connected-revenue-control-2') },
  { badge: 'CL', category: 'Cloud Modernisation', title: 'Multi-region AWS platform', image: img('1451187580459-43490279c0fa'), tags: ['Route 53', 'Global Accelerator', 'Warm standby'],
    text: 'Global traffic management with a European production region and an APAC warm standby.', result: 'Stable global entry with regional endpoint groups.', href: page('global-traffic-management-for-a-multi-region-aws-platform') },
  { badge: 'AI', category: 'AI & Automation', title: 'Practical business automation', image: img('1485827404703-89b55fcc595e'), tags: ['AI development', 'Automation', 'Integration'],
    text: 'AI and automation solutions that reduce manual work and make better use of business data.', result: 'Designed to improve efficiency and support informed decisions.', href: page() },
  { badge: 'SB', category: 'Smart Buildings', title: 'Building management platform', image: img('1486406146926-c627a92ad1ab'), tags: ['Energy management', 'Access control', 'Compliance'],
    text: 'An AWS platform giving facility managers live operational visibility and maintenance insight.', result: 'Building data and operations in one place.', href: page('aws-smart-building-management-platform-case-study-for-facility-intelligence') },
  { badge: 'MM', category: 'Membership SaaS', title: 'Member management platform', image: img('1522071820081-009f0129c71c'), tags: ['Onboarding', 'Administration', 'Governance'],
    text: 'One cloud platform for industry bodies and associations to manage members across organisations.', result: 'Less manual administration and clearer management reporting.', href: page('how-ficode-built-a-multi-organisation-membership-management-platform-on-aws') },
]
const heights = ['lg:h-[66%]', 'lg:h-[72%]', 'lg:h-[78%]', 'lg:h-[85%]', 'lg:h-[92%]']

function ProjectDetails({ project }) {
  return (
    <div className="relative flex h-full min-h-[26rem] flex-col">
      <img src={project.image} alt={`${project.category} illustration`} width="1800" height="1200" loading="lazy" draggable="false" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/20" />
      <div className="relative flex flex-1 flex-col items-start justify-end gap-3 p-4 sm:p-6">
        <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1 text-sm">{project.category}</span>
        <h3 className="text-2xl font-bold">{project.title}</h3>
        <p className="section-description text-white/80">{project.text}</p>
        <ul className="grid w-full gap-3 border-y border-white/15 py-3 sm:grid-cols-3">
          {project.tags.map((tag) => <li key={tag} className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={18} className="shrink-0 text-white" aria-hidden="true" />{tag}</li>)}
        </ul>
        <p className="section-description w-full rounded-2xl border border-white/15 p-3 italic">{project.result}</p>
        <a href={project.href} target="_blank" rel="noreferrer" className="button-sweep button-sweep--primary grad mt-2 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold">Explore the Case Study<ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  )
}

export default function Work() {
  const [active, setActive] = useState(0)
  const mobileTrack = useRef(null)
  const move = (step) => {
    const next = (active + step + work.length) % work.length
    setActive(next)
    if (mobileTrack.current?.clientWidth) {
      mobileTrack.current.children[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    }
  }
  const syncMobileActive = () => {
    const track = mobileTrack.current
    if (track?.clientWidth) setActive(Math.round(track.scrollLeft / track.clientWidth))
  }
  const controls = [[-1, ArrowLeft, 'Previous'], [1, ArrowRight, 'Next']]
  // Waiting cards first (the next one sits closest to the open card), open card last
  const ordered = work.map((_, k) => (active + work.length - 1 - k) % work.length)

  return (
    <Section id="work" className="bg-mist">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <Heading>Our Work</Heading>
        <div className="hidden items-center gap-3 sm:flex">
          {controls.map(([step, Icon, label]) => (
            <button key={label} onClick={() => move(step)} aria-label={`${label} project`} className="grid size-12 place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white"><Icon size={20} /></button>
          ))}
        </div>
      </div>

      <div className="mt-8 sm:mt-10">
        <div ref={mobileTrack} onScroll={syncMobileActive} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden" role="region" aria-label="Our Work projects">
          {work.map((project, index) => (
            <article key={project.title} className="w-[calc(100%-1rem)] shrink-0 snap-start overflow-hidden rounded-[2rem] bg-ink text-white shadow-xl shadow-ink/20" role="group" aria-label={`${index + 1} of ${work.length}: ${project.title}`}>
              <ProjectDetails project={project} />
            </article>
          ))}
        </div>
        <motion.div drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15}
          onDragEnd={(_, { offset }) => Math.abs(offset.x) > 60 && move(offset.x < 0 ? 1 : -1)}
          className="mx-auto hidden min-w-0 max-w-6xl cursor-grab items-center active:cursor-grabbing sm:flex lg:h-[27rem]">
          {ordered.map((index, position) => {
            const p = work[index]
            const open = index === active
            return (
              <motion.article key={p.title} layout transition={{ duration: 0.45 }} style={{ borderRadius: 32 }}
                className={`relative overflow-hidden bg-ink text-white shadow-xl shadow-ink/20 ${open ? 'min-w-0 flex-1 lg:h-full' : `-mr-14 hidden w-40 shrink-0 lg:block ${heights[position]}`}`}>
                {open ? (
                    <ProjectDetails project={p} />
                ) : (
                  <button onClick={() => setActive(index)} aria-label={`Open ${p.title}`} className="absolute inset-0 text-left">
                    <img src={p.image} alt="" width="1800" height="1200" loading="lazy" draggable="false" className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                    <span className="grad absolute left-3 top-4 grid size-11 place-items-center rounded-xl font-bold">{p.badge}</span>
                    <span className="absolute bottom-5 left-3 block max-w-24">
                      <span className="block text-xs text-white/75">{p.category}</span>
                      <span className="mt-1 block font-sans text-sm font-bold leading-tight">{p.title}</span>
                    </span>
                  </button>
                )}
              </motion.article>
            )
          })}
        </motion.div>
        <div className="mt-4 flex justify-center gap-3 sm:hidden" role="group" aria-label="Project carousel controls">
          {controls.map(([step, Icon, label]) => (
            <button key={label} onClick={() => move(step)} aria-label={`${label} project`} className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white transition hover:bg-ink hover:text-white"><Icon size={20} /></button>
          ))}
        </div>
      </div>
    </Section>
  )
}