import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import AnimatedSection from '../common/AnimatedSection'
import { Award, CheckCircle } from 'lucide-react'
import aboutBg from '../../assets/images/About.jpeg'
import aboutImage from '../../assets/images/What.jpeg'

const aboutStats = [
  { value: 1000, suffix: '+', label: 'Projects Completed' },
  { value: 98, suffix: '%', label: 'Success Rate' },
  { value: 25, suffix: '+', label: 'States Covered' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="about" className="relative section-padding overflow-hidden" style={{ backgroundImage: `url(${aboutBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <AnimatedSection direction="right" className="order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={aboutImage}
                  alt="Airport construction site requiring NOC clearance"
                  className="w-full h-72 md:h-96 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-xl px-6 py-4 shadow-xl">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="up" className="order-1 lg:order-2 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Pioneers in Airport NOC Clearance
            </h2>
            <p className="text-white/80 mb-6 leading-relaxed">
              We are India&apos;s leading AAI-approved airport NOC consultants with over 15
              years of experience. Our team of certified professionals has successfully
              navigated the complex clearance process for 1000+ projects across 25+ states.
            </p>
            <p className="text-white/80 mb-8 leading-relaxed">
              From initial surveys to final NOC issuance, we handle every aspect with
              precision and professionalism, ensuring 98% first-time approval rate.
            </p>

            <div ref={ref} className="grid grid-cols-3 gap-4 mb-8">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-primary">
                    {inView ? <CountUp end={stat.value} duration={2} /> : '0'}{stat.suffix}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {[
                'AAI & DGCA Approved consultants',
                'Pan India coverage across 25+ states',
                '98% first-time approval rate',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 justify-center lg:justify-start">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-white">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                className="px-6 py-3 text-white font-semibold rounded-xl transition-all duration-300 hover:opacity-90 hover:scale-105 text-sm"
                style={{ backgroundColor: '#001F40' }}
              >
                Read more About Us
              </button>
            </div>
          </AnimatedSection>


        </div>
      </div>
    </section>
  )
}
