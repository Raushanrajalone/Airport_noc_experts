import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../common/AnimatedSection'
import { Calendar, User, Tag, ArrowRight } from 'lucide-react'

export default function BlogCard({ blog, index }) {
  return (
    <AnimatedSection delay={index * 0.1} direction="up">
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="card-premium overflow-hidden h-full flex flex-col"
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            loading="lazy"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
              {blog.category}
            </span>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(blog.date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {blog.author}
            </span>
          </div>
          <h3 className="text-base font-bold text-secondary mb-2 line-clamp-2 hover:text-primary transition-colors">
            {blog.title}
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1 line-clamp-3">
            {blog.excerpt}
          </p>
          <button className="inline-flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all">
            Read More <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatedSection>
  )
}
