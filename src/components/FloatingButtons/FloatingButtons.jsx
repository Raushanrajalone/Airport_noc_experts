import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'

export default function FloatingButtons() {
  return (
    <>
      <a
        href="https://wa.me/919876543210?text=Hello%20I%20need%20information"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
        className="fixed right-4 bottom-4 md:right-6 md:bottom-6 z-[9999] bg-[#25D366] hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg rounded-full px-4 py-2.5 md:px-5 md:py-3 flex items-center gap-2 text-white font-semibold text-sm md:text-base"
      >
        <FaWhatsapp className="w-5 h-5 md:w-6 md:h-6" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <a
        href="tel:+919876543210"
        aria-label="Call"
        title="Call"
        className="fixed left-4 bottom-4 md:left-6 md:bottom-6 z-[9999] bg-[#2589FF] hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg rounded-full px-4 py-2.5 md:px-5 md:py-3 flex items-center gap-2 text-white font-semibold text-sm md:text-base"
      >
        <FaPhoneAlt className="w-5 h-5 md:w-6 md:h-6" />
        <span className="hidden sm:inline">Call</span>
      </a>
    </>
  )
}