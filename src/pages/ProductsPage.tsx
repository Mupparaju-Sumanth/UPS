import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Layers, Box, Pipette, Target } from 'lucide-react'
import { products } from '../lib/products'

const iconMap = { layers: Layers, box: Box, injection: Pipette, target: Target }

export default function ProductsPage() {
  return (
    <>
      <Helmet>
        <title>Products | Uday Precision Solutions</title>
        <meta name="description" content="Precision mould bases: Low Pressure Die Casting, Gravity Die Casting, Injection Mould Bases, and High Precision Caps & Closures." />
      </Helmet>
      <div className="pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4"
          >
            Our Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-secondary/90 mb-12 max-w-2xl"
          >
            Precision mould base solutions for die casting, injection moulding, and high-precision applications.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product, i) => {
              const Icon = iconMap[product.icon as keyof typeof iconMap] ?? Box
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4, boxShadow: '0 20px 40px -15px rgba(10, 37, 64, 0.12)' }}
                  className="p-8 rounded-xl border border-highlight bg-white shadow-card hover:border-accent/30 hover:shadow-card-hover transition-all"
                >
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h2 className="font-heading font-semibold text-xl text-primary">{product.name}</h2>
                  <p className="mt-3 text-secondary/90">{product.description}</p>
                  {product.applications && product.applications.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-sm font-semibold text-primary mb-2">Applications</h3>
                      <ul className="list-disc list-inside text-sm text-secondary/80 space-y-1">
                        {product.applications.map((app) => (
                          <li key={app}>{app}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
