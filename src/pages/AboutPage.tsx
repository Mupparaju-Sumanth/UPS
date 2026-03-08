import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About | Uday Precision Solutions</title>
        <meta name="description" content="Learn about Uday Precision Solutions — vision, mission, and engineering philosophy in precision mould base manufacturing." />
      </Helmet>
      <div className="pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-3xl md:text-4xl text-primary mb-12"
          >
            About Us
          </motion.h1>

          <section className="mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading font-semibold text-xl text-primary mb-4"
            >
              Company Overview
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-secondary/90 leading-relaxed"
            >
              Uday Precision Solutions is a Hyderabad-based precision mould base manufacturer operating from IDA Jeedimetla.
              Our facility spans approximately 5400 sq ft and supports high precision manufacturing for automotive, aerospace, and tooling industries.
              We are committed to delivering mould base solutions engineered for reliability and performance.
            </motion.p>
          </section>

          <section className="mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading font-semibold text-xl text-primary mb-4"
            >
              Vision
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-secondary/90 leading-relaxed"
            >
              To become a global leader in mould base manufacturing known for precision and innovation.
            </motion.p>
          </section>

          <section className="mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading font-semibold text-xl text-primary mb-4"
            >
              Mission
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-secondary/90 leading-relaxed"
            >
              Deliver precision engineered mould bases that exceed customer expectations.
            </motion.p>
          </section>

          <section>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading font-semibold text-xl text-primary mb-4"
            >
              Engineering Philosophy
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-secondary/90 leading-relaxed"
            >
              We combine modern machining infrastructure with rigorous quality standards to handle complex operations including compound angles and critical precision requirements. Every component is manufactured with high accuracy and a focus on long-term partnerships and trust.
            </motion.p>
          </section>
        </div>
      </div>
    </>
  )
}
