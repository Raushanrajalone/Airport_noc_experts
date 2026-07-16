import { Link } from 'react-router-dom'
import {
  Phone,
  Mail,
  MapPin,
  ArrowUp,
} from 'lucide-react'
import AnimatedSection from '../common/AnimatedSection'
import footerLogo from '../../assets/images/Webpage.jpeg'

const quickLinks = [
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Industries', href: '#industries' },
  { name: 'Blog', href: '/blog', isRoute: true },
  { name: 'Process', href: '#process' },
  { name: 'Deliverables', href: '#deliverables' },
  { name: 'Clients', href: '#clients' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

const serviceLinks = [
  'Airport NOC',
  'DGPS Survey',
  'Topographic Survey',
  'OLS Study',
  'Documentation',
  'Post NOC Support',
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <AnimatedSection direction="up">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <img src={footerLogo} alt="Airport NOC Experts" className="h-10 w-auto" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                India&apos;s most trusted AAI-approved Airport NOC consultants.
                15+ years of experience with 98% success rate across 25+ states.
              </p>
              <div className="flex gap-3">
                {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                  <a
                    key={social}
                    href={`#${social}`}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 text-xs font-bold"
                    aria-label={social}
                  >
                    {social[0].toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="up" delay={0.1}>
            <div>
              <h3 className="text-base font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    {link.isRoute ? (
                      <Link
                        to={link.href}
                        className="text-gray-400 hover:text-primary text-sm transition-colors"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <button
                        onClick={() => scrollTo(link.href)}
                        className="text-gray-400 hover:text-primary text-sm transition-colors"
                      >
                        {link.name}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="up" delay={0.2}>
            <div>
              <h3 className="text-base font-bold mb-6">Our Services</h3>
              <ul className="space-y-3">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <button
                      onClick={() => scrollTo('#services')}
                      className="text-gray-400 hover:text-primary text-sm transition-colors"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="up" delay={0.3}>
            <div>
              <h3 className="text-base font-bold mb-6">Contact Info</h3>
              <div className="space-y-4">
                <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-400 hover:text-primary text-sm transition-colors">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  +91 98765 43210
                </a>
                <a href="mailto:info@airportnocexperts.com" className="flex items-center gap-3 text-gray-400 hover:text-primary text-sm transition-colors">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  info@airportnocexperts.com
                </a>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>New Delhi, India<br />Pan India Operations</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Airport NOC Experts. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-lg bg-primary/20 hover:bg-primary flex items-center justify-center transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 text-primary hover:text-white" />
          </button>
        </div>
      </div>
    </footer>
  )
}
