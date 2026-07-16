import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import {
  FileSearch,
  MapPin,
  ClipboardCheck,
  FileText,
  Send,
  Award,
} from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: FileSearch,
    title: 'Initial Consultation',
    description: 'Free assessment of your project requirements and location analysis.',
  },
  {
    num: '02',
    icon: MapPin,
    title: 'Site Survey',
    description: 'DGPS precision survey and topographic mapping of the project site.',
  },
  {
    num: '03',
    icon: ClipboardCheck,
    title: 'OLS Study',
    description: 'Obstacle Limitation Surface analysis for height compliance check.',
  },
  {
    num: '04',
    icon: FileText,
    title: 'Documentation',
    description: 'Complete preparation and compilation of all required documents.',
  },
  {
    num: '05',
    icon: Send,
    title: 'AAI Submission',
    description: 'Formal submission to AAI regional office with follow-up management.',
  },
  {
    num: '06',
    icon: Award,
    title: 'NOC Issued',
    description: 'Successful clearance and handover of your Airport NOC certificate.',
  },
]

export default function Process() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="process" className="section-padding bg-background overflow-hidden">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="Our Process"
          title="Streamlined NOC Process"
          subtitle="A proven 6-step process that ensures timely and successful NOC clearance"
        />

        <div ref={ref} className="relative mt-8">
          <div className="hidden lg:block absolute top-16 left-[8%] right-[8%] h-1 bg-gray-200 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              className="h-full bg-primary rounded-full"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <AnimatedSection key={step.num} delay={index * 0.15} direction="up" className="text-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative z-10"
                >
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white border-4 border-primary mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <step.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                  </div>
                  <div className="text-xs font-bold text-primary mb-2">
                    Step {step.num}
                  </div>
                  <h3 className="text-sm md:text-base font-bold text-secondary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed hidden md:block">
                    {step.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
