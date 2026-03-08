import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Send, ExternalLink } from 'lucide-react'

const MAP_ADDRESS = 'Plot No 78, IDA Jeedimetla, Phase VI, Mettakanigudem, Hyderabad, Telangana 500055'
const MAP_LINK = 'https://maps.app.goo.gl/5TNijWWv5My1DDar7'
// Exact coordinates for Uday Precision Solutions pin
const MAP_LAT = 17.528881657855415
const MAP_LNG = 78.4330076817185
const MAP_EMBED_SRC = `https://www.google.com/maps?output=embed&q=${MAP_LAT},${MAP_LNG}`

// Google Forms: replace YOUR_GOOGLE_FORM_ID with your form ID from the form URL (/d/e/FORM_ID/).
// Get entry IDs via Google Form → ⋮ → Get pre-filled link; then replace each entry.XXXX below.
const GOOGLE_FORM = {
  action: 'https://docs.google.com/forms/d/e/YOUR_GOOGLE_FORM_ID/formResponse',
  entries: {
    name: 'entry.REPLACE_NAME',
    company: 'entry.REPLACE_COMPANY',
    email: 'entry.REPLACE_EMAIL',
    phone: 'entry.REPLACE_PHONE',
    message: 'entry.REPLACE_MESSAGE',
  },
}

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact | Uday Precision Solutions</title>
        <meta name="description" content="Get in touch with Uday Precision Solutions. Plot No 78, IDA Jeedimetla, Hyderabad. Request a quote for precision mould bases." />
      </Helmet>
      <div className="pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-secondary/80 mb-10"
          >
            Reach out for quotes and enquiries.
          </motion.p>

          {/* Two-column layout: Get in Touch | Request a Quote — same height, card style */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Left: Get in Touch */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-xl border border-highlight shadow-card p-8 lg:min-h-[420px] flex flex-col"
            >
              <h2 className="font-heading font-semibold text-xl text-primary mb-3 text-left">
                Get in Touch
              </h2>
              <p className="text-secondary/80 text-sm mb-8 text-left">
                We'd love to hear from you. Contact us for any enquiries or request a quote for your project.
              </p>
              <div className="space-y-6 text-left">
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-primary text-sm">Address</p>
                    <p className="text-secondary/90 text-sm mt-0.5">
                      Plot No 78, IDA Jeedimetla<br />
                      Phase VI, Mettakanigudem<br />
                      Hyderabad, Telangana 500055<br />
                      India
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-primary text-sm">Email</p>
                    <a
                      href="mailto:sales@udayprecisionsolutions.com"
                      className="text-accent text-sm mt-0.5 block hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none rounded"
                    >
                      sales@udayprecisionsolutions.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-primary text-sm">Phone</p>
                    <a href="tel:+919291692709" className="text-secondary/90 text-sm mt-0.5 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none rounded">+91 92916 92709</a>
                  </div>
                </div>
              </div>
              <div className="mt-auto pt-6">
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none rounded"
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Right: Request a Quote form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl border border-highlight shadow-card p-8 lg:min-h-[420px] flex flex-col"
            >
              <h2 className="font-heading font-semibold text-xl text-primary mb-3 text-left">
                Request a Quote
              </h2>
              <form
                action={GOOGLE_FORM.action}
                method="POST"
                target="_blank"
                className="space-y-5 flex-1 flex flex-col"
              >
                <div className="space-y-5">
                  <div className="text-left">
                    <label htmlFor="name" className="block text-sm font-medium text-primary mb-1.5">
                      Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      name={GOOGLE_FORM.entries.name}
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg border border-highlight bg-white text-secondary placeholder:text-steel focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                    />
                  </div>
                  <div className="text-left">
                    <label htmlFor="company" className="block text-sm font-medium text-primary mb-1.5">
                      Company
                    </label>
                    <input
                      id="company"
                      name={GOOGLE_FORM.entries.company}
                      type="text"
                      placeholder="Company name"
                      className="w-full px-4 py-3 rounded-lg border border-highlight bg-white text-secondary placeholder:text-steel focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                    />
                  </div>
                  <div className="text-left">
                    <label htmlFor="email" className="block text-sm font-medium text-primary mb-1.5">
                      Email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name={GOOGLE_FORM.entries.email}
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-lg border border-highlight bg-white text-secondary placeholder:text-steel focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                    />
                  </div>
                  <div className="text-left">
                    <label htmlFor="phone" className="block text-sm font-medium text-primary mb-1.5">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name={GOOGLE_FORM.entries.phone}
                      type="tel"
                      placeholder="+91 (xxx) xxx-xxxx"
                      className="w-full px-4 py-3 rounded-lg border border-highlight bg-white text-secondary placeholder:text-steel focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                    />
                  </div>
                  <div className="text-left">
                    <label htmlFor="message" className="block text-sm font-medium text-primary mb-1.5">
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name={GOOGLE_FORM.entries.message}
                      rows={4}
                      required
                      placeholder="Tell us about your project..."
                      className="w-full px-4 py-3 rounded-lg border border-highlight bg-white text-secondary placeholder:text-steel focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none resize-none transition-colors"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full mt-auto flex items-center justify-center gap-2 px-4 py-3.5 bg-accent text-white font-semibold rounded-lg shadow-glow hover:bg-accent/90 hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <Send className="w-5 h-5" />
                  Send Request
                </button>
              </form>
            </motion.div>
          </div>

          {/* Full-width map below */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 rounded-xl overflow-hidden border border-highlight shadow-card aspect-video w-full"
          >
            <iframe
              title="UPS Location"
              src={MAP_EMBED_SRC}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </>
  )
}
