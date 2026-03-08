import { motion } from 'framer-motion'

export default function EngineeringCapability() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-xs uppercase tracking-[0.2em] text-steel font-medium mb-3"
        >
          Engineering Capability
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.05 }}
          className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary"
        >
          Mastering Critical Angles with Precision
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-4 w-16 h-0.5 bg-accent rounded-full"
        />
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.15 }}
          className="mt-8 text-secondary/90 leading-relaxed text-lg"
        >
          Our engineering expertise allows us to handle complex machining including compound angles and critical precision operations.
        </motion.p>
      </div>
    </section>
  )
}
