import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import industries from '../../data/industries'

function IndustryCard({ industry, index }) {
  if (industry.image) {
    return (
      <AnimatedSection delay={index * 0.1} direction="up">
        <div className="relative card-premium p-6 text-center h-full group cursor-pointer overflow-hidden">
          <img src={industry.image} alt={industry.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <h3 className="text-lg font-bold text-white mb-2">{industry.title}</h3>
            <p className="text-white text-sm leading-relaxed">{industry.description}</p>
          </div>
        </div>
      </AnimatedSection>
    )
  }
  return (
    <AnimatedSection delay={index * 0.1} direction="up">
      <div className="card-premium p-6 text-center h-full group cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-secondary/5 mx-auto mb-4 flex items-center justify-center group-hover:bg-primary/10 transition-all duration-300">
          <industry.icon className="w-8 h-8 text-secondary group-hover:text-primary transition-colors group-hover:scale-110 transition-all" />
        </div>
        <h3 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
          {industry.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {industry.description}
        </p>
      </div>
    </AnimatedSection>
  )
}

export default function Industries() {
  return (
    <section id="industries" className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="Industries We Serve"
          title="Trusted Across Industries"
          subtitle="Providing Airport NOC solutions to diverse sectors across India"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <IndustryCard key={industry.id} industry={industry} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
