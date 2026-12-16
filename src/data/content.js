import { Bot, Code2, RefreshCw, Database, Plug, CloudCog, Users, Layers, Heart, ShieldCheck, Repeat, LifeBuoy, HeartPulse, Landmark, GraduationCap, Building2, ShoppingBag, Zap } from 'lucide-react'

export const logo = '/images/logos/ficode-color.webp'
export const logoWhite = '/images/logos/ficode-white.svg'
export const teamPhoto = '/images/photos/about-team.webp'

export const nav = [['Home', 'home'], ['About Us', 'about'], ['Services', 'services'], ['Industries', 'industries'], ['Our Work', 'work'], ['FAQs', 'faq'], ['Contact Us', 'contact']]
export const stats = [[1000, 'Projects Delivered'], [200, 'Trusted Customers'], [140, 'Technology Professionals'], [10, 'Years of Experience']]

export const clients = [
  ['British Gas', '/images/logos/british-gas.webp'], ['KONE', '/images/logos/kone.webp'], ['Spirent', '/images/logos/spirent.webp'],
  ['Opera', '/images/logos/opera.webp'], ['Aptara', '/images/logos/aptara.webp'], ['mmob', '/images/logos/mmob.webp'],
  ['Econowise', '/images/logos/econowise.webp'], ['Raise Health', '/images/logos/raise-health.webp'], ['YourGP', '/images/logos/yourgp.webp'],
].map(([name, src]) => ({ name, src }))

export const services = [
  [Bot, 'AI & Automation', 'Apply AI and automation to reduce manual steps and improve day-to-day decisions.', 'ai-development'],
  [Code2, 'Software Development', 'Bespoke web, mobile and SaaS products designed for your users and workflows.', 'software-development'],
  [RefreshCw, 'Digital Transformation', 'Modernise existing systems in manageable stages around business priorities.', 'digital-transformation'],
  [Database, 'Data & Cloud Technologies', 'Build secure cloud and data foundations for reliable services and useful insight.', 'cloud-computing'],
  [Plug, 'API Integration', 'Connect platforms so information can move smoothly across your business.', 'api-integration'],
  [CloudCog, 'AWS Cloud Modernisation', 'Evolve AWS environments for resilience, scale and efficient operations.', 'aws'],
].map(([icon, title, text, slug]) => ({ icon, title, text, href: `https://www.ficode.com/${slug}` }))

export const strengths = [
  [Users, 'Experienced Technology Professionals', 'A multidisciplinary team of developers, architects and consultants.'],
  [Layers, 'Scalable Digital Solutions', 'Systems designed for today, with room to grow as needs change.'],
  [Heart, 'Customer-Focused Approach', 'Plans shaped around your users, operations and business goals.'],
  [ShieldCheck, 'Secure & Reliable Development', 'Quality and security considered throughout delivery.'],
  [Repeat, 'Agile Development Process', 'Regular progress reviews keep priorities and decisions visible.'],
  [LifeBuoy, 'Long-Term Technical Support', 'Ongoing care to help your products improve after launch.'],
]

export const tech = {
  Frontend: ['React.js', 'Angular', 'JavaScript'], Backend: ['Node.js', 'Python', '.NET', 'Java'],
  Cloud: ['AWS', 'Azure', 'Google Cloud'], Database: ['PostgreSQL', 'MongoDB', 'MySQL'], AI: ['OpenAI', 'LangChain', 'Machine Learning'],
}

const projectImages = {
  '1576091160399-112ba8d25d1d': '/images/photos/clinical-imaging.webp',
  '1460925895917-afdab827c52f': '/images/photos/revenue-platform.webp',
  '1677442136019-21780efad99a': '/images/photos/ai-automation.webp',
}
const img = (id) => projectImages[id]
export const projects = [
  ['Healthcare Technology', 'Connected imaging, surgical measurement and reporting in one clinical workflow.', img('1576091160399-112ba8d25d1d'), 'connecting-dicom-imaging-surgical-measurement-and-reporting-in-one-clinical-workflow'],
  ['Digital Platforms', 'Billing, projects and payments brought into one view of revenue.', img('1460925895917-afdab827c52f'), 'from-fragmented-billing-administration-to-connected-revenue-control-2'],
  ['AI & Automation', 'Workflows that cut manual effort and support better decisions.', img('1677442136019-21780efad99a'), ''],
].map(([category, text, image, slug]) => ({ category, text, image, href: `https://www.ficode.com/our-work/${slug}` }))

export const steps = [
  ['Discover & Plan', 'Map goals, users and current technology before setting a practical delivery path.'],
  ['Design & De-risk', 'Validate user journeys and technical choices before major build work.'],
  ['Build & Integrate', 'Develop, connect and test the solution with regular team input.'],
  ['Launch & Adopt', 'Release carefully and help your team get comfortable with the new tools.'],
  ['Improve & Support', 'Maintain performance and expand capabilities as your needs change.'],
]

export const industries = [[HeartPulse, 'Healthcare'], [Landmark, 'FinTech'], [GraduationCap, 'Education'], [Building2, 'Real Estate'], [ShoppingBag, 'Retail & Ecommerce'], [Zap, 'Utilities']]

// Summaries of feedback published on ficode.com, not verbatim quotes.
export const feedback = [
  ['Claire White', 'Orelia', 'Credits Ficode’s flexibility, communication and digital work with replacing a clunky buying process and supporting growth.'],
  ['Dave Lapsley', 'Econowise Group', 'Describes a long relationship across simple and complex projects, with Ficode working as part of their own team.'],
  ['Mark Coulson', 'Mydatenight', 'Chose Ficode as an offshore partner after careful review, and praises the effort and attention to detail.'],
  ['Chris Lunn', 'Digity', 'Says the proactive team anticipated issues and helped raise client satisfaction.'],
]
