import { useEffect, useRef, useState } from 'react'
import { motion, animate, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const Section = ({ id, className = '', children }) => (
  <section id={id} className={`px-5 py-16 lg:py-20 ${className}`}><div className="mx-auto max-w-6xl">{children}</div></section>
)
export const Heading = ({ children, className = '' }) => (
  <h2 className={`max-w-2xl ${className}`}>{children}</h2>
)
export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }} transition={{ delay, duration: 0.5 }}>{children}</motion.div>
)
export const Button = ({ href, children, light }) => (
  <motion.a href={href} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold ${light ? 'border border-ink/15 bg-white text-ink' : 'grad text-white shadow-lg shadow-blue/25'}`}>
    {children}<ArrowRight size={18} aria-hidden="true" />
  </motion.a>
)
export function Counter({ to }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!seen) return
    const controls = animate(0, to, { duration: 1.6, onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [seen, to])
  return <span ref={ref}>{value}+</span>
}
