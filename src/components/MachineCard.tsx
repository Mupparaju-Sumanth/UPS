import { motion } from 'framer-motion'
import { Cpu } from 'lucide-react'
import type { Machine } from '../lib/machines'

interface MachineCardProps {
  machine: Machine
  onClick?: () => void
}

export default function MachineCard({ machine, onClick }: MachineCardProps) {
  return (
    <motion.div
      whileHover={{ boxShadow: '0 0 28px rgba(255, 122, 24, 0.3), 0 4px 20px -4px rgba(10, 37, 64, 0.12)', scale: 1.02 }}
      className="rounded-xl border border-steel-dark/30 bg-white shadow-card overflow-hidden cursor-pointer transition-all hover:border-accent/40 focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:outline-none"
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      <div className="aspect-video bg-steel/20 flex items-center justify-center overflow-hidden relative">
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
          <Cpu className="w-16 h-16" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent pointer-events-none" />
      </div>
      <div className="p-5">
        <h3 className="font-heading font-semibold text-primary text-lg">{machine.name}</h3>
        <p className="text-sm text-steel mt-1">{machine.type}</p>
        {machine.specs && (
          <ul className="mt-3 text-sm text-secondary/90 space-y-1 font-mono">
            {machine.specs.map((s) => (
              <li key={s.label}>
                {s.label}: {s.value}
              </li>
            ))}
          </ul>
        )}
        {machine.description && (
          <p className="mt-3 text-sm text-secondary/80">{machine.description}</p>
        )}
      </div>
    </motion.div>
  )
}
