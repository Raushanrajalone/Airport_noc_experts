import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import AnimatedSection from '../common/AnimatedSection'
import SectionHeading from '../common/SectionHeading'
import faqData from '../../data/faq'

function FAQItem({ item, isOpen, onClick }) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden hover:border-primary/30 transition-colors">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left"
        aria-expanded={isOpen}
      >
        <span className={`text-sm md:text-base font-semibold transition-colors ${
          isOpen ? 'text-primary' : 'text-secondary'
        }`}>
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 ml-4"
        >
          <ChevronDown className={`w-5 h-5 transition-colors ${
            isOpen ? 'text-primary' : 'text-gray-400'
          }`} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-5 pb-5">
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openId, setOpenId] = useState(1)

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Get answers to common questions about Airport NOC process"
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqData.map((item, index) => (
            <AnimatedSection key={item.id} delay={index * 0.05} direction="up">
              <FAQItem
                item={item}
                isOpen={openId === item.id}
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
