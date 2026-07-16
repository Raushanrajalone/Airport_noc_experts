import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Quote, Star } from 'lucide-react'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import 'swiper/css'
import 'swiper/css/pagination'

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    designation: 'Director, Kumar Constructions',
    rating: 5,
    text: 'Airport NOC Experts made the entire NOC process seamless. Their team handled everything from surveys to documentation, and we received our clearance ahead of schedule.',
    initials: 'RK',
    color: 'bg-primary',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    designation: 'Project Manager, Tata Realty',
    rating: 5,
    text: 'Exceptional professionalism and expertise. Their detailed documentation and follow-up with AAI saved us weeks of delays. Highly recommended for any large-scale project.',
    initials: 'PS',
    color: 'bg-secondary',
  },
  {
    id: 3,
    name: 'Amit Patel',
    designation: 'CEO, Patel Infrastructure',
    rating: 5,
    text: 'We have used their services for 3 projects now. Their accuracy and 98% success rate speaks for itself. The team is responsive and delivers on time, every time.',
    initials: 'AP',
    color: 'bg-primary-dark',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    designation: 'Architect, Reddy Associates',
    rating: 5,
    text: 'As an architect, I need reliable consultants for height clearances. Airport NOC Experts has been our go-to partner for all NOC requirements. Outstanding service.',
    initials: 'SR',
    color: 'bg-secondary-light',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    designation: 'VP, Adani Realty',
    rating: 5,
    text: 'Their DGPS survey precision and thorough documentation ensured our high-rise project received clearance without any issues. Truly experts in their field.',
    initials: 'VS',
    color: 'bg-primary',
  },
]

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mx-2 h-full border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <Quote className="w-8 h-8 text-primary/20 mb-4" />
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        &ldquo;{testimonial.text}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${testimonial.color} flex items-center justify-center`}>
          <span className="text-white text-sm font-bold">{testimonial.initials}</span>
        </div>
        <div>
          <h4 className="text-sm font-bold text-secondary">{testimonial.name}</h4>
          <p className="text-xs text-gray-500">{testimonial.designation}</p>
        </div>
      </div>
      <div className="flex gap-0.5 mt-3">
        {Array.from({ length: testimonial.rating }, (_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="Testimonials"
          title="What Our Clients Say"
          subtitle="Real feedback from our satisfied clients across India"
        />

        <AnimatedSection>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
        </AnimatedSection>
      </div>
    </section>
  )
}
