import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, MapPin, Headphones, Clock } from 'lucide-react'

const features = [
  { icon: Shield, label: 'AAI Approved Consultants' },
  { icon: MapPin, label: 'DGPS Precision Survey' },
  { icon: Headphones, label: 'End-to-End NOC Support' },
  { icon: Clock, label: 'Timely Delivery' },
]

export default function FeatureStrip() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="relative z-10 bg-white shadow-lg -mt-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-100">
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-3 py-6 px-4 lg:px-6 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-secondary leading-tight">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
