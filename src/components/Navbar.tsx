import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollPosition } from '../hooks/useScrollPosition'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrolled = useScrollPosition(30)
  const location = useLocation()

  const showSolidNav = scrolled || location.pathname !== '/'
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolidNav
          ? 'bg-primary backdrop-blur-xl border-b border-primary shadow-nav'
          : 'bg-primary/90 md:bg-transparent md:backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 shrink-0 focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none rounded">
            <img src="/logo.png" alt="Uday Precision Solutions" className="h-9 md:h-10 w-auto" />
            <span className="font-heading font-semibold text-white text-sm md:text-base whitespace-nowrap">
              Uday Precision Solutions
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`relative text-sm font-medium transition-colors py-1 ${
                  location.pathname === to ? 'text-accent' : 'text-white/90 hover:text-white'
                } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent after:transition-transform after:duration-200 after:origin-left ${
                  location.pathname === to ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                } after:w-full focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none rounded`}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="px-4 py-2.5 bg-accent text-white text-sm font-semibold rounded-lg shadow-glow hover:bg-accent/90 hover:shadow-[0_0_24px_rgba(255,122,24,0.4)] transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none"
            >
              Request Quote
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-white focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none rounded"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-t border-accent/30 shadow-lg"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 px-3 rounded-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary focus-visible:outline-none ${
                    location.pathname === to
                      ? 'text-accent bg-accent/10 border-l-2 border-accent'
                      : 'text-white hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-4 py-3 bg-accent text-white text-center font-semibold rounded-lg hover:bg-accent/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary focus-visible:outline-none"
              >
                Request Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
