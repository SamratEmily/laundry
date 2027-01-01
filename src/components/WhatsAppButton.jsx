import { MessageCircle } from 'lucide-react'

export const WHATSAPP_NUMBER = '966559637429'
export const PHONE_DISPLAY = '+966 55 963 7429'
export const OWNER_NAME = 'Ripon'

export function buildWhatsAppHref(customMessage) {
  const msg = customMessage || `Assalamu alaikum ${OWNER_NAME}, I need laundry service in Makkah.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}

function buildMessage({ packageName, serviceType, customMessage, isGeneral }) {
  if (customMessage) return customMessage
  if (isGeneral || (!packageName && !serviceType)) {
    return `Assalamu alaikum ${OWNER_NAME}, I need laundry pickup in Makkah.`
  }
  if (packageName) {
    return `Assalamu alaikum ${OWNER_NAME}, I want to book the ${packageName} package. Please help me with pickup.`
  }
  if (serviceType) {
    return `Assalamu alaikum ${OWNER_NAME}, I'm interested in ${serviceType}. Please help me with pickup.`
  }
  return `Assalamu alaikum ${OWNER_NAME}, I need laundry pickup in Makkah.`
}

export default function WhatsAppButton({
  packageName,
  serviceType,
  customMessage,
  isGeneral = false,
  label = 'Book on WhatsApp',
  sublabel,
  size = 'md',
  variant = 'primary',
  showIcon = true,
  className = '',
}) {
  const href = buildWhatsAppHref(buildMessage({ packageName, serviceType, customMessage, isGeneral }))

  const sizeClasses = {
    sm: 'px-4 py-2.5 text-sm gap-2',
    md: 'px-5 py-3 text-[0.95rem] gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5',
  }

  const variantClasses = {
    primary:
      'bg-[#16A34A] hover:bg-[#15803D] text-white shadow-[0_6px_18px_-4px_rgba(22,163,74,0.45)] hover:shadow-[0_10px_24px_-4px_rgba(22,163,74,0.55)]',
    emerald:
      'bg-[#0B3B2E] hover:bg-[#114F3D] text-white shadow-[0_6px_18px_-4px_rgba(11,59,46,0.35)]',
    gold:
      'bg-[#C89D46] hover:bg-[#B88D38] text-[#07241C] shadow-[0_6px_18px_-4px_rgba(200,157,70,0.42)]',
    ivory:
      'bg-[#FBF5E6] hover:bg-[#F3E7CB] text-[#0B3B2E] border border-[#C89D46]/35',
    tint:
      'bg-[#E8F5EC] hover:bg-[#D7EEDF] text-[#0B3B2E] border border-[#0B3B2E]/10',
    outline:
      'bg-white hover:bg-[#FAF9F5] text-[#0B3B2E] border border-[#0B3B2E]/20',
    red:
      'bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-[0_6px_18px_-4px_rgba(220,38,38,0.4)]',
    dark:
      'bg-[#07241C] hover:bg-[#0B3B2E] text-white shadow-sm',
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center font-semibold rounded-full
        transition-all duration-200 cursor-pointer no-underline text-center active:scale-[0.98]
        ${sizeClasses[size]}
        ${variantClasses[variant] || variantClasses.primary}
        ${className}
      `}
    >
      {showIcon && (
        <MessageCircle
          size={size === 'sm' ? 16 : 19}
          strokeWidth={2.2}
          className="shrink-0"
        />
      )}
      <span className="flex flex-col leading-tight">
        <span>{label}</span>
        {sublabel && <span className="text-[0.72rem] font-normal opacity-85 mt-0.5">{sublabel}</span>}
      </span>
    </a>
  )
}
