import { motion } from 'framer-motion'
import { Crosshair, Factory, Truck, Users } from 'lucide-react'

const features = [
  {
    icon: Crosshair,
    title: 'Precision Engineering',
    description: 'Every component manufactured with high accuracy.',
  },
  {
    icon: Factory,
    title: 'Modern Manufacturing',
    description: 'Advanced machining infrastructure.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description: 'Consistent and dependable production.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'Long term partnerships and trust.',
  },
]

export default function Features() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-xs uppercase tracking-[0.2em] text-steel font-medium text-center mb-3"
        >
          Why Choose UPS
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.05 }}
          className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary text-center mb-4"
        >
          Why Choose UPS
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="mx-auto w-16 h-0.5 bg-accent rounded-full mb-14"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, boxShadow: '0 20px 40px -15px rgba(10, 37, 64, 0.15), 0 8px 16px -8px rgba(10, 37, 64, 0.08)' }}
              className="p-6 rounded-xl border-t-2 border-accent/50 border border-highlight bg-white shadow-card hover:border-accent/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-primary text-lg">{item.title}</h3>
              <p className="mt-2 text-secondary/80 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
