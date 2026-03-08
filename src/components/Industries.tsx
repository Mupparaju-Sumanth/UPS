import { motion } from 'framer-motion'
import { Car, Plane, Wrench, Factory, Box } from 'lucide-react'

const industries = [
  { icon: Car, name: 'Automotive' },
  { icon: Plane, name: 'Aerospace' },
  { icon: Wrench, name: 'Tooling' },
  { icon: Factory, name: 'Manufacturing' },
  { icon: Box, name: 'Plastic Injection Molding' },
]

export default function Industries() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-xs uppercase tracking-[0.2em] text-steel font-medium text-center mb-3"
        >
          Industries We Serve
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.05 }}
          className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary text-center mb-4"
        >
          Industries We Serve
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="mx-auto w-16 h-0.5 bg-accent rounded-full mb-14"
        />
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {industries.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, boxShadow: '0 20px 40px -15px rgba(10, 37, 64, 0.12)' }}
              className="flex flex-col items-center gap-3 p-6 rounded-xl bg-background border border-highlight shadow-card hover:border-accent/30 hover:shadow-card-hover transition-all"
            >
              <item.icon className="w-10 h-10 text-accent" />
              <span className="font-medium text-secondary">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
