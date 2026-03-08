import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { machines } from '../lib/machines'
import MachineCard from '../components/MachineCard'
import MachineModal from '../components/MachineModal'

export default function FacilitiesPage() {
  const [selectedMachine, setSelectedMachine] = useState<typeof machines[0] | null>(null)

  return (
    <>
      <Helmet>
        <title>Facilities | Uday Precision Solutions</title>
        <meta name="description" content="Explore our manufacturing facilities and precision machines at Uday Precision Solutions, Hyderabad." />
      </Helmet>
      <div className="pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4"
          >
            Our Facilities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-secondary/90 mb-12 max-w-2xl"
          >
            Premium industrial machine grid showcasing our manufacturing capabilities.
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map((machine, i) => (
              <motion.div
                key={machine.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <MachineCard
                  machine={machine}
                  onClick={() => setSelectedMachine(machine)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <MachineModal
        machine={selectedMachine}
        onClose={() => setSelectedMachine(null)}
      />
    </>
  )
}
