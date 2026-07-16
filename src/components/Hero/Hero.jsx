import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { useForm } from 'react-hook-form'
import {
  Plane,
  Award,
  Clock,
  FolderCheck,
  MapPin,
  CheckCircle,
} from 'lucide-react'
import homeBg from '../../assets/images/Home.jpeg'

const stats = [
  { icon: Clock, value: 15, suffix: '+', label: 'Years Experience' },
  { icon: FolderCheck, value: 1000, suffix: '+', label: 'Projects Delivered' },
  { icon: Award, value: 98, suffix: '%', label: 'Success Rate' },
  { icon: MapPin, value: 25, suffix: '+', label: 'States Covered' },
]

function StatCard({ icon: Icon, value, suffix, label, delay }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center"
    >
      <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
      <div className="text-2xl md:text-3xl font-bold text-white">
        {inView ? <CountUp end={value} duration={2} /> : '0'}{suffix}
      </div>
      <div className="text-xs text-white/70 mt-1">{label}</div>
    </motion.div>
  )
}

export default function Hero() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const onSubmit = (data) => {
    console.log('Lead Form Data:', data)
    alert('Thank you! We will contact you soon.')
    reset()
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${homeBg})` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/70 via-secondary/50 to-secondary/40" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-10 md:right-20 opacity-10"
        >
          <Plane className="w-32 h-32 md:w-48 md:h-48 text-white transform -rotate-45" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-40 left-10 opacity-10"
        >
          <Plane className="w-20 h-20 md:w-28 md:h-28 text-white transform rotate-45" />
        </motion.div>
      </div>

      <div className="relative z-10 container-custom mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          <div ref={ref} className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-6">
                <Award className="w-4 h-4" />
                AAI Approved Consultants
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Airport NOC
              <span className="text-primary block mt-2">Experts</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 mb-4 max-w-xl"
            >
              NOC required for all buildings within{' '}
              <span className="text-primary font-semibold">56 Kms</span> around
              airport as per AAI Norms.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 mb-10 max-w-xl"
            >
              India&apos;s most trusted Airport NOC consultants with 15+ years
              of experience in obtaining AAI clearance for residential,
              commercial, and industrial projects across 25+ states.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
            >
              {stats.map((stat, i) => (
                <StatCard key={stat.label} {...stat} delay={0.5 + i * 0.1} />
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full"
          >
            <div className="bg-white/30 backdrop-blur-xl rounded-2xl shadow-2xl p-5 md:p-6">
              <h3 className="text-lg font-bold text-secondary mb-1">
                Get Free Consultation
              </h3>
              <p className="text-gray-500 text-xs mb-4">
                Fill in your details and our experts will reach out within 24
                hours.
              </p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                <div>
                  <label htmlFor="hero-name" className="sr-only">Full Name</label>
                  <input
                    id="hero-name"
                    type="text"
                    placeholder="Your Full Name"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="hero-email" className="sr-only">Email Address</label>
                  <input
                    id="hero-email"
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                    })}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="hero-phone" className="sr-only">Phone Number</label>
                  <input
                    id="hero-phone"
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    {...register('phone', { required: 'Phone is required' })}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="hero-location" className="sr-only">Project Location</label>
                  <input
                    id="hero-location"
                    type="text"
                    placeholder="Project Location (City, State)"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    {...register('location', { required: 'Location is required' })}
                  />
                  {errors.location && (
                    <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02] flex items-center justify-center gap-2 text-sm"
                >
                  <CheckCircle className="w-5 h-5" />
                  Get Free Consultation
                </button>
              </form>
              <p className="text-xs text-gray-400 text-center mt-3">
                Trusted by 1000+ clients across India
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path
            d="M0 60V20C240 0 480 40 720 20C960 0 1200 40 1440 20V60H0Z"
            fill="#F8FAFC"
          />
        </svg>
      </div>
    </section>
  )
}
