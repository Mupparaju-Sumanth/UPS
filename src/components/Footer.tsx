import { Link } from 'react-router-dom'

const footerLinks = {
  Company: [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
  ],
  Facilities: [{ to: '/facilities', label: 'Facilities' }],
  Products: [{ to: '/products', label: 'Products' }],
  Contact: [{ to: '/contact', label: 'Contact' }],
}

export default function Footer() {
  return (
    <footer className="bg-secondary text-white border-t-2 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-heading font-semibold text-accent mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-block text-white/80 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-px after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left after:w-full focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary focus-visible:outline-none rounded"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <Link
            to="/"
            className="flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary focus-visible:outline-none rounded"
          >
            <img src="/logo.png" alt="UPS" className="h-8 w-auto" />
            <span className="font-heading font-semibold">Uday Precision Solutions</span>
          </Link>
          <p className="text-white/80 text-base font-heading font-medium not-italic">Pioneering Precision in Every Angle</p>
        </div>
        <div className="mt-6 text-sm text-white/60 space-y-1">
          <p className="font-medium text-white/70">More ways to connect</p>
          <p>Plot No 78, IDA Jeedimetla, Phase VI, Mettakanigudem</p>
          <p>Hyderabad, Telangana 500055, India</p>
          <a
            href="mailto:sales@udayprecisionsolutions.com"
            className="hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary focus-visible:outline-none rounded"
          >
            sales@udayprecisionsolutions.com
          </a>
        </div>
      </div>
    </footer>
  )
}
