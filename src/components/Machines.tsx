import { motion } from 'framer-motion'
import { Cpu } from 'lucide-react'
import { machines } from '../lib/machines'

export default function Machines() {
  return (
    <section className="min-h-[70vh] py-20 md:py-28 bg-background flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-xs uppercase tracking-[0.2em] text-steel font-medium text-center mb-3"
        >
          Our Facility
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.05 }}
          className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary text-center mb-4"
        >
          Facility Preview
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
          className="mx-auto w-16 h-0.5 bg-accent rounded-full mb-14"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {machines.map((machine, i) => (
            <motion.div
              key={machine.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ boxShadow: '0 0 28px rgba(255, 122, 24, 0.25), 0 4px 20px -4px rgba(10, 37, 64, 0.1)' }}
              className="rounded-xl border border-highlight bg-white shadow-card overflow-hidden hover:border-accent/30 transition-all"
            >
              <div className="aspect-video bg-steel/10 flex items-center justify-center overflow-hidden relative">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    if (target.nextElementSibling) (target.nextElementSibling as HTMLElement).style.display = 'flex'
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center text-steel" style={{ display: 'none' }}>
                  <Cpu className="w-16 h-16" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-primary text-lg">{machine.name}</h3>
                <p className="text-sm text-steel mt-0.5">{machine.type}</p>
                {machine.specs && (
                  <ul className="mt-3 text-sm text-secondary/80 space-y-0.5 font-mono">
                    {machine.specs.map((s) => (
                      <li key={s.label}>
                        {s.label}: {s.value}
                      </li>
                    ))}
                  </ul>
                )}
                {machine.description && (
                  <p className="mt-3 text-sm text-secondary/80 line-clamp-2">{machine.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
