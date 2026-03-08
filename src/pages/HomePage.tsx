import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import CompanyIntro from '../components/CompanyIntro'
import Stats from '../components/Stats'
import Features from '../components/Features'
import Industries from '../components/Industries'
import Machines from '../components/Machines'
import Products from '../components/Products'
import Timeline from '../components/Timeline'
import EngineeringCapability from '../components/EngineeringCapability'
import CTA from '../components/CTA'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Uday Precision Solutions | Precision Mould Base Manufacturing</title>
        <meta name="description" content="Uday Precision Solutions is a Hyderabad-based precision mould base manufacturer delivering high quality engineering solutions for automotive, aerospace and tooling industries." />
        <meta name="keywords" content="mould base manufacturer Hyderabad, precision machining Hyderabad, die casting mould base manufacturer India, injection mould base supplier Hyderabad" />
      </Helmet>
      <Hero />
      <CompanyIntro />
      <Stats />
      <Features />
      <Industries />
      <Machines />
      <Products />
      <Timeline />
      <EngineeringCapability />
      <CTA />
    </>
  )
}
