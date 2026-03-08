import { motion } from 'framer-motion'
import { Layers, Box, Pipette, Target } from 'lucide-react'
import { products } from '../lib/products'

const iconMap = { layers: Layers, box: Box, injection: Pipette, target: Target }

export default function Products() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-xs uppercase tracking-[0.2em] text-steel font-medium text-center mb-3"
        >
          Our Products
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.05 }}
          className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary text-center mb-4"
        >
          Products
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="mx-auto w-16 h-0.5 bg-accent rounded-full mb-14"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => {
            const Icon = iconMap[product.icon as keyof typeof iconMap] ?? Box
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4, boxShadow: '0 20px 40px -15px rgba(10, 37, 64, 0.12)' }}
                className="p-6 rounded-xl bg-background border border-highlight shadow-card hover:border-accent/30 hover:shadow-card-hover transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-primary text-lg">{product.name}</h3>
                <p className="mt-2 text-sm text-secondary/80 leading-relaxed">{product.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
