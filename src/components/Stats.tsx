import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 1500
    const step = value / (duration / 16)
    let current = 0
    const timer = setInterval(() => {
      current += step
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else setCount(Math.floor(current))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

const stats = [
  { value: 5400, suffix: ' sq ft', label: 'Facility' },
  { value: 350, suffix: '+', label: 'Mould bases delivered' },
  { value: 2023, suffix: '', label: 'Since' },
]

export default function Stats() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map(({ value, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-8 rounded-xl border border-highlight bg-background shadow-card hover:shadow-card-hover hover:border-accent/20 transition-all duration-200"
            >
              <div className="font-heading font-bold text-4xl md:text-5xl text-accent">
                <AnimatedNumber value={value} suffix={suffix} />
              </div>
              <div className="mx-auto mt-3 w-12 h-0.5 bg-accent/80 rounded-full" />
              <div className="mt-3 text-secondary font-medium text-sm uppercase tracking-wider">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
