import { motion as Motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppHref, OWNER_NAME } from './WhatsAppButton'

export default function FloatingWhatsApp() {
  const href = buildWhatsAppHref(
    `Assalamu alaikum ${OWNER_NAME}, I'd like to schedule a laundry pickup in Makkah.`
  )

  return (
    <Motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.75, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      className="fixed end-4 bottom-4 sm:end-5 sm:bottom-5 z-50 w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#25D366] text-white flex items-center justify-center whatsapp-glow no-underline shadow-xl"
    >
      <MessageCircle size={27} strokeWidth={2.2} />
    </Motion.a>
  )
}
