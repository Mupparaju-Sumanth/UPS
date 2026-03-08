import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Cpu } from 'lucide-react'
import type { Machine } from '../lib/machines'

interface MachineModalProps {
  machine: Machine | null
  onClose: () => void
}

export default function MachineModal({ machine, onClose }: MachineModalProps) {
  useEffect(() => {
    if (machine) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [machine])

  return (
    <AnimatePresence>
      {machine && (
        <div key={machine.id}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-2xl md:w-full z-50 md:max-h-[90vh] overflow-auto bg-white rounded-xl shadow-2xl"
          >
            <div className="sticky top-0 flex justify-end p-2 bg-white/95 z-10">
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-highlight text-secondary"
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 pt-0">
              <div className="aspect-video rounded-lg overflow-hidden bg-steel/10 mb-6">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const fallback = target.nextElementSibling as HTMLElement
                    if (fallback) fallback.style.display = 'flex'
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center text-steel" style={{ display: 'none' }}>
                  <Cpu className="w-20 h-20" />
                </div>
              </div>
              <h2 className="font-heading font-bold text-2xl text-primary">{machine.name}</h2>
              <p className="text-accent font-medium mt-1">{machine.type}</p>
              {machine.specs && (
                <ul className="mt-4 text-secondary space-y-2 font-mono text-sm">
                  {machine.specs.map((s) => (
                    <li key={s.label}>
                      <span className="text-steel">{s.label}:</span> {s.value}
                    </li>
                  ))}
                </ul>
              )}
              {machine.description && (
                <p className="mt-4 text-secondary/90">{machine.description}</p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
