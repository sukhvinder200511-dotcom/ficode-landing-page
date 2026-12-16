import { useState } from 'react'
import { Building2, Mail, MapPin, Phone, Send, User } from 'lucide-react'
import { Heading, Section } from '../components/ui'

const placeholders = { name: 'Enter your full name', email: 'you@company.com', phone: '+44 7000 000000', company: 'Your company name', message: 'Tell us what you want to build, your goals and timeline' }
const photo = '/images/photos/team-collaboration.webp'
const icons = { name: User, email: Mail, phone: Phone, company: Building2 }
const info = [
  [Phone, 'Call us', '+44 800 102 6528', 'tel:+448001026528'],
  [Mail, 'Email us', 'sales@ficode.com', 'mailto:sales@ficode.com'],
  [MapPin, 'Visit us', 'Fort Dunlop, Birmingham, B24 9FD, UK', 'https://www.google.com/maps/search/?api=1&query=Fort+Dunlop+Birmingham+B24+9FD'],
]

const fields = [['name', 'Full Name', 'text', 'name'], ['email', 'Email Address', 'email', 'email'], ['phone', 'Phone Number', 'tel', 'tel'], ['company', 'Company Name', 'text', 'organization'], ['message', 'Project Requirements']]
const empty = { name: '', email: '', phone: '', company: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email, such as you@company.com.'
  if (!/^\+?[\d\s()-]{7,20}$/.test(v.phone)) e.phone = 'Enter a phone number with at least 7 digits.'
  if (!v.company.trim()) e.company = 'Enter your company name.'
  if (v.message.trim().length < 20) e.message = 'Describe your project in at least 20 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (e) => { setValues({ ...values, [e.target.name]: e.target.value }); setSent(false) }
  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return document.getElementById(Object.keys(found)[0]).focus()
    const body = fields.map(([key, label]) => `${label}: ${values[key]}`).join('\n')
    window.location.href = `mailto:sales@ficode.com?subject=Project enquiry&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <Section id="contact" className="bg-white">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-mist shadow-2xl shadow-ink/10 lg:grid-cols-[1fr_1.35fr]">
        <div className="relative overflow-hidden bg-ink p-8 text-white sm:p-12">
          <img src={photo} alt="" width="1800" height="1200" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink/90" />
          <div className="grad absolute -bottom-24 -right-24 size-72 rounded-full opacity-60 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <Heading>Tell us about your project</Heading>
            <p className="section-description mt-4 text-white/75">Share your goals and our team will get back to you within 1 business day.</p>
            <ul className="mt-10 space-y-4">
              {info.map(([Icon, label, value, href]) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:bg-white/10">
                    <span className="grad grid size-11 shrink-0 place-items-center rounded-xl"><Icon size={20} aria-hidden="true" /></span>
                    <span className="min-w-0"><span className="block text-sm text-white/60">{label}</span><span className="block break-words font-semibold">{value}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="grid content-center gap-5 p-6 sm:grid-cols-2 sm:p-10">
          {fields.map(([key, label, type, auto]) => {
            const Tag = type ? 'input' : 'textarea'
            const Icon = icons[key]
            return (
              <div key={key} className={type ? '' : 'sm:col-span-2'}>
                <label htmlFor={key} className="mb-1.5 block text-sm font-semibold">{label}</label>
                <div className="relative">
                  {Icon && <Icon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden="true" />}
                  <Tag id={key} name={key} type={type} rows={type ? undefined : 4} autoComplete={auto} placeholder={placeholders[key]} value={values[key]} onChange={change}
                    aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined}
                    className={`block w-full rounded-xl border border-ink/15 bg-white py-3 pr-4 transition focus:border-blue focus:ring-4 focus:ring-blue/10 aria-[invalid=true]:border-red-600 ${Icon ? 'pl-11' : 'pl-4'}`} />
                </div>
                {errors[key] && <p id={`${key}-error`} className="mt-1 text-sm text-red-700">{errors[key]}</p>}
              </div>
            )
          })}
          <button type="submit" className="button-sweep--primary grad flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue/25 transition hover:-translate-y-0.5 sm:col-span-2">Submit<Send size={18} aria-hidden="true" /></button>
          <p role="status" className="text-sm sm:col-span-2">{sent && 'Your email app should open with the details filled in. Press send there to finish.'}</p>
        </form>
      </div>
    </Section>
  )
}