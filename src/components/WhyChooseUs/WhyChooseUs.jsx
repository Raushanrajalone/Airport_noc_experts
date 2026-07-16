import { motion } from 'framer-motion'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import {
  Trophy,
  Cpu,
  Target,
  Clock,
  Globe,
  Users,
} from 'lucide-react'

const reasons = [
  { icon: Trophy, title: 'Experience', description: '15+ years of proven expertise in Airport NOC clearance' },
  { icon: Cpu, title: 'Technology', description: 'Advanced DGPS and surveying technology for precision' },
  { icon: Target, title: 'Accuracy', description: '98% first-time approval rate with meticulous documentation' },
  { icon: Clock, title: 'Delivery', description: 'Timely project completion with proactive follow-ups' },
  { icon: Globe, title: 'Pan India', description: 'Coverage across 25+ states with local expertise' },
  { icon: Users, title: 'Professional Team', description: 'AAI-certified consultants and licensed surveyors' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Why Choose Us"
          title="Why Clients Trust Us"
          subtitle="We deliver excellence with every NOC project"
          light
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <AnimatedSection key={reason.title} delay={index * 0.1} direction="up">
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 h-full"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
