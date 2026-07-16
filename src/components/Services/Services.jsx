import { motion } from 'framer-motion'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import services from '../../data/services'

function ServiceCard({ service, index }) {
  return (
    <AnimatedSection delay={index * 0.1} direction="up">
      <div className="card-premium p-6 md:p-8 h-full group cursor-pointer">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
          <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </AnimatedSection>
  )
}

export default function Services() {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="Our Services"
          title="Comprehensive Airport NOC Solutions"
          subtitle="End-to-end consulting services for all your airport clearance needs"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <div className="flex justify-end mt-8">
          <button
            className="px-6 py-3 text-white font-semibold rounded-xl transition-all duration-300 hover:opacity-90 hover:scale-105 text-sm"
            style={{ backgroundColor: '#5079A4' }}
          >
            View All Services
          </button>
        </div>
      </div>
    </section>
  )
}
