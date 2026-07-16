import AnimatedSection from './AnimatedSection'

export default function SectionHeading({ badge, title, subtitle, light = false }) {
  return (
    <AnimatedSection className="text-center mb-12 md:mb-16">
      {badge && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 ${
          light
            ? 'bg-white/10 text-white/80'
            : 'bg-primary/10 text-primary'
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
        light ? 'text-white' : 'text-secondary'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl mx-auto ${
          light ? 'text-gray-300' : 'text-gray-500'
        }`}>
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  )
}
