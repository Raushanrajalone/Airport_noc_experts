import { motion } from 'framer-motion'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import {
  FileBarChart,
  Mountain,
  Image,
  ClipboardList,
  Award,
} from 'lucide-react'

const deliverables = [
  { icon: FileBarChart, title: 'Survey Report', description: 'Comprehensive survey data with accurate measurements and analysis' },
  { icon: Mountain, title: 'Contour Maps', description: 'Detailed topographic contour maps showing elevation data' },
  { icon: Image, title: 'Orthomosaic', description: 'High-resolution aerial imagery mosaic for site documentation' },
  { icon: ClipboardList, title: 'OLS Report', description: 'Obstacle Limitation Surface compliance report and analysis' },
  { icon: Award, title: 'Certificates', description: 'All necessary certificates for AAI NOC submission' },
]

export default function Deliverables() {
  return (
    <section id="deliverables" className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="Deliverables"
          title="What You Get"
          subtitle="Complete documentation package for successful NOC clearance"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {deliverables.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.1} direction="zoom">
              <motion.div
                whileHover={{ scale: 1.05, y: -8 }}
                className="card-premium p-6 text-center h-full"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-base font-bold text-secondary mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
