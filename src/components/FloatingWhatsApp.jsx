import { MessageCircle } from 'lucide-react'
import { buildWhatsAppHref, OWNER_NAME } from './WhatsAppButton'

export default function FloatingWhatsApp() {
  const href = buildWhatsAppHref(
    `Assalamu alaikum ${OWNER_NAME}. I need laundry service in Makkah.`
  )

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center whatsapp-glow hover:scale-105 transition-all no-underline shadow-xl"
    >
      <MessageCircle size={28} strokeWidth={2.2} />
    </a>
  )
}
