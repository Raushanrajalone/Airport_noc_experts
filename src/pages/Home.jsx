import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import FeatureStrip from '../components/FeatureStrip/FeatureStrip'
import About from '../components/About/About'
import Services from '../components/Services/Services'
import Industries from '../components/Industries/Industries'
import Process from '../components/Process/Process'
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs'
import Deliverables from '../components/Deliverables/Deliverables'
import Clients from '../components/Clients/Clients'
import Testimonials from '../components/Testimonials/Testimonials'
import FAQ from '../components/FAQ/FAQ'
import Contact from '../components/Contact/Contact'
import Footer from '../components/Footer/Footer'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        const el = document.querySelector(location.state.scrollTo)
        if (el) {
          const offset = 80
          const top = el.getBoundingClientRect().top + window.scrollY - offset
          window.scrollTo({ top, behavior: 'smooth' })
        }
      }, 100)
    }
  }, [location.state])
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeatureStrip />
      <About />
      <Services />
      <Industries />
      <Process />
      <WhyChooseUs />
      <Deliverables />
      <Clients />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}
