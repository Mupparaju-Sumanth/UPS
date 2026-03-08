import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const events = [
  { year: '2023', title: 'Company founded in July 2023.' },
  { year: 'April 2024', title: 'Facility expansion.' },
  { year: 'May 2024', title: 'Delivered 100 mould bases.' },
  { year: 'March 2025', title: 'Reached 350 mould bases delivered.' },
]

export default function Timeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-xs uppercase tracking-[0.2em] text-steel font-medium text-center mb-3"
        >
          Our Journey
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.05 }}
          className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary text-center mb-4"
        >
          Growth Timeline
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="mx-auto w-16 h-0.5 bg-accent rounded-full mb-14"
        />
        <div ref={ref} className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-primary to-accent rounded-full opacity-80" />
          <div className="space-y-10 md:space-y-0">
            {events.map((event, i) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.35 }}
                className={`relative flex flex-col md:flex-row md:items-center gap-4 md:gap-8 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="md:w-1/2 md:pr-12 md:text-right" style={i % 2 === 1 ? { order: 2 } : {}}>
                  <div className="font-heading font-bold text-accent text-lg md:text-xl">{event.year}</div>
                </div>
                <div className="hidden md:flex absolute left-1/2 w-5 h-5 rounded-full bg-accent -translate-x-1/2 border-4 border-white shadow-card z-10" />
                <div className="md:w-1/2 md:pl-12 md:text-left" style={i % 2 === 1 ? { order: 1 } : {}}>
                  <p className="text-secondary py-2 px-4 rounded-lg bg-white/80 shadow-card border border-highlight/50">{event.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
