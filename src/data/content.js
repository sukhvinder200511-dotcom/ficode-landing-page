import { Bot, Code2, RefreshCw, Database, Plug, CloudCog, Users, Layers, Heart, ShieldCheck, Repeat, LifeBuoy, HeartPulse, Landmark, GraduationCap, Building2, ShoppingBag, Zap } from 'lucide-react'

const up = 'https://www.ficode.com/wp-content/uploads/'
export const logo = up + '2025/08/ficodeNewlogo.webp'
export const logoWhite = up + '2026/10/Ficode-logo-white.svg'
export const teamPhoto = up + '2025/08/7eb4aeddda19fbe16df0ce8df7bb66824300bfd8-scaled-1.jpg'

export const nav = [['Home', 'home'], ['About Us', 'about'], ['Services', 'services'], ['Industries', 'industries'], ['Our Work', 'work'], ['FAQs', 'faq'], ['Contact Us', 'contact']]
export const stats = [[1000, 'Projects Delivered'], [200, 'Trusted Customers'], [140, 'Technology Professionals'], [10, 'Years of Experience']]

export const clients = [
  ['British Gas', '2026/11/British-gas.webp'], ['KONE', '2026/11/kone.webp'], ['Spirent', '2026/11/spirent-logo.webp'],
  ['Opera', '2025/03/opera-logo.png'], ['Aptara', '2025/03/aptara-logo.png'], ['mmob', '2025/03/mmob-logo.png'],
  ['Econowise', '2026/11/econowise.webp'], ['Raise Health', '2026/11/raise-health.webp'], ['YourGP', '2025/03/yourgp-logo.png'],
].map(([name, path]) => ({ name, src: up + path }))

export const services = [
  [Bot, 'AI & Automation', 'Practical AI that removes repetitive work, with human oversight where it matters.', 'ai-development'],
  [Code2, 'Software Development', 'Bespoke web, mobile and SaaS products built around how your business runs.', 'software-development'],
  [RefreshCw, 'Digital Transformation', 'Modernise operations in manageable stages, keeping what already works.', 'digital-transformation'],
  [Database, 'Data & Cloud Technologies', 'Secure data foundations that give clearer insight and room to scale.', 'cloud-computing'],
  [Plug, 'API Integration', 'Connect your systems so data and teams move together.', 'api-integration'],
  [CloudCog, 'AWS Cloud Modernisation', 'Migrate and modernise with an AWS Select Tier Services Partner.', 'aws'],
].map(([icon, title, text, slug]) => ({ icon, title, text, href: `https://www.ficode.com/${slug}` }))

export const strengths = [
  [Users, 'Experienced Technology Professionals', '140+ developers, architects and consultants.'],
  [Layers, 'Scalable Digital Solutions', 'Architecture that grows with your users.'],
  [Heart, 'Customer-Focused Approach', 'We start with the outcome your team needs.'],
  [ShieldCheck, 'Secure & Reliable Development', 'ISO 9001 and ISO 27001 certified.'],
  [Repeat, 'Agile Development Process', 'Visible progress and regular feedback.'],
  [LifeBuoy, 'Long-Term Technical Support', '24/7 support across time zones.'],
]

export const tech = {
  Frontend: ['React.js', 'Angular', 'JavaScript'], Backend: ['Node.js', 'Python', '.NET', 'Java'],
  Cloud: ['AWS', 'Azure', 'Google Cloud'], Database: ['PostgreSQL', 'MongoDB', 'MySQL'], AI: ['OpenAI', 'LangChain', 'Machine Learning'],
}

const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75`
export const projects = [
  ['Healthcare Technology', 'Connected imaging, surgical measurement and reporting in one clinical workflow.', img('1576091160399-112ba8d25d1d'), 'connecting-dicom-imaging-surgical-measurement-and-reporting-in-one-clinical-workflow'],
  ['Digital Platforms', 'Billing, projects and payments brought into one view of revenue.', img('1460925895917-afdab827c52f'), 'from-fragmented-billing-administration-to-connected-revenue-control-2'],
  ['AI & Automation', 'Workflows that cut manual effort and support better decisions.', img('1677442136019-21780efad99a'), ''],
].map(([category, text, image, slug]) => ({ category, text, image, href: `https://www.ficode.com/our-work/${slug}` }))

export const steps = [
  ['Discover & Strategise', 'Agree objectives, opportunities and a clear roadmap.'],
  ['Design & Validate', 'Test architecture and prototypes to reduce risk early.'],
  ['Develop & Deliver', 'Engineer, integrate and test secure software.'],
  ['Launch & Enable', 'Deploy smoothly and prepare your team to use it.'],
  ['Support & Evolve', 'Maintain and improve as your needs change.'],
]

export const industries = [[HeartPulse, 'Healthcare'], [Landmark, 'FinTech'], [GraduationCap, 'Education'], [Building2, 'Real Estate'], [ShoppingBag, 'Retail & Ecommerce'], [Zap, 'Utilities']]

// Summaries of feedback published on ficode.com, not verbatim quotes.
export const feedback = [
  ['Claire White', 'Orelia', 'Credits Ficode’s flexibility, communication and digital work with replacing a clunky buying process and supporting growth.'],
  ['Dave Lapsley', 'Econowise Group', 'Describes a long relationship across simple and complex projects, with Ficode working as part of their own team.'],
  ['Mark Coulson', 'Mydatenight', 'Chose Ficode as an offshore partner after careful review, and praises the effort and attention to detail.'],
  ['Chris Lunn', 'Digity', 'Says the proactive team anticipated issues and helped raise client satisfaction.'],
]
