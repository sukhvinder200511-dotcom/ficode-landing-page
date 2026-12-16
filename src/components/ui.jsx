import { Children, cloneElement, isValidElement } from 'react'
import { useEffect, useRef, useState } from 'react'
import { motion, animate, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const Section = ({ id, className = '', children }) => (
  <section id={id} className={`px-5 py-16 lg:py-20 ${className}`}><div className="mx-auto max-w-6xl">{children}</div></section>
)
const wordVariants = {
  hidden: { opacity: 0, y: -16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function animateHeadingWords(children) {
  return Children.map(children, (child) => {
    if (typeof child === 'string') {
      return child.split(/(\s+)/).map((part, index) => (
        /^\s+$/.test(part) ? part : <motion.span key={index} className="inline-block" variants={wordVariants}>{part}</motion.span>
      ))
    }
    if (isValidElement(child) && child.props.children) {
      return cloneElement(child, undefined, animateHeadingWords(child.props.children))
    }
    return child
  })
}

export const Heading = ({ children, className = '', ...props }) => {
  const reduce = useReducedMotion()
  return (
    <motion.h2
      {...props}
      className={`max-w-2xl ${className}`}
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.6 }}
      variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } } }}
    >
      {animateHeadingWords(children)}
    </motion.h2>
  )
}
export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }} transition={{ delay, duration: 0.5 }}>{children}</motion.div>
)
export const Button = ({ href, children, light, blueHover = false }) => (
  <motion.a href={href} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
    className={`button-sweep inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold ${light ? 'button-sweep--light border border-ink/15 bg-white text-ink' : 'button-sweep--primary grad text-white shadow-lg shadow-blue/25'} ${blueHover ? 'button-sweep--blue' : ''}`}>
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
