import { motion } from 'framer-motion'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import dlfImg from '../../assets/icons/dlf.jpeg'
import adaniImg from '../../assets/icons/Adani.jpeg'
import tataImg from '../../assets/icons/Tata.jpeg'
import relianceImg from '../../assets/icons/Reliance.jpeg'
import mahiImg from '../../assets/icons/Mahi.jpeg'
import ltImg from '../../assets/icons/LT.jpeg'
import gdImg from '../../assets/icons/gd.jpeg'

const clients = [
  { name: 'DLF', color: '#1a3c6d', image: dlfImg },
  { name: 'Adani', color: '#0055a4', image: adaniImg },
  { name: 'Tata', color: '#1c3d6e', image: tataImg },
  { name: 'Reliance', color: '#d4213d', image: relianceImg },
  { name: 'Mahindra', color: '#e63e11', image: mahiImg },
  { name: 'L&T', color: '#003d6b', image: ltImg },
  { name: 'Godrej', color: '#006d44', image: gdImg },
]

function ClientLogo({ client }) {
  if (client.image) {
    return (
      <motion.div
        whileHover={{ scale: 1.05, y: -3 }}
        className="relative rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 h-24"
      >
        <img src={client.image} alt={client.name} className="absolute inset-0 w-full h-full object-cover" />
      </motion.div>
    )
  }
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -3 }}
      className="bg-white rounded-xl shadow-md p-6 md:p-8 flex items-center justify-center border border-gray-100 hover:shadow-xl transition-all duration-300 h-24"
    >
      <span
        className="text-xl md:text-2xl font-bold tracking-wider"
        style={{ color: client.color }}
      >
        {client.name}
      </span>
    </motion.div>
  )
}

export default function Clients() {
  return (
    <section id="clients" className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="Our Clients"
          title="Trusted by Industry Leaders"
          subtitle="Proud to serve top corporations and organizations across India"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {clients.map((client, index) => (
            <AnimatedSection key={client.name} delay={index * 0.08} direction="up">
              <ClientLogo client={client} />
            </AnimatedSection>
          ))}
        </div>

        <div className="flex justify-end mt-8">
          <button
            className="px-6 py-3 text-white font-semibold rounded-xl transition-all duration-300 hover:opacity-90 hover:scale-105 text-sm"
            style={{ backgroundColor: '#5079A4' }}
          >
            View All Clients
          </button>
        </div>
      </div>
    </section>
  )
}
