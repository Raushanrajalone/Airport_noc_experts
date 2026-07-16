import { useForm } from 'react-hook-form'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Clock,
} from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 98765 43210',
    detail: 'Mon-Sat 9AM to 6PM',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'info@airportnocexperts.com',
    detail: 'We reply within 24 hours',
  },
  {
    icon: MapPin,
    title: 'Address',
    value: 'New Delhi, India',
    detail: 'Pan India Operations',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    value: 'Mon - Sat',
    detail: '9:00 AM - 6:00 PM',
  },
]

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = (data) => {
    console.log('Contact Form:', data)
    alert('Thank you for contacting us! We will get back to you shortly.')
    reset()
  }

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="Contact Us"
          title="Get In Touch"
          subtitle="Ready to start your project? Contact us for a free consultation"
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <AnimatedSection direction="right" className="lg:col-span-2 space-y-4">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-secondary">{info.title}</h4>
                  <p className="text-sm text-gray-700">{info.value}</p>
                  <p className="text-xs text-gray-400">{info.detail}</p>
                </div>
              </div>
            ))}
          </AnimatedSection>

          <AnimatedSection direction="left" className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h3 className="text-xl font-bold text-secondary mb-6">
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      {...register('name', { required: 'Name is required' })}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                      })}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      {...register('phone', { required: 'Phone is required' })}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-project" className="block text-sm font-medium text-gray-700 mb-1">
                      Project Type
                    </label>
                    <input
                      id="contact-project"
                      type="text"
                      placeholder="e.g., Residential, Commercial"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      {...register('project')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                    {...register('message', { required: 'Message is required' })}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02] flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
