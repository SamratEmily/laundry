import { ArrowUpRight, MessageCircle } from 'lucide-react'

export const WHATSAPP_NUMBER = '966555936534'
export const PHONE_DISPLAY = '+966 55 593 6534'
export const OWNER_NAME = 'Ripon'

export function buildWhatsAppHref(customMessage) {
  const msg =
    customMessage ||
    `Assalamu alaikum ${OWNER_NAME}, I'd like to schedule a laundry pickup in Makkah.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}

function buildMessage({ packageName, serviceType, customMessage, isGeneral }) {
  if (customMessage) return customMessage
  if (isGeneral || (!packageName && !serviceType)) {
    return `Assalamu alaikum ${OWNER_NAME}, I'd like to schedule a laundry pickup in Makkah.`
  }
  if (packageName) {
    return `Assalamu alaikum ${OWNER_NAME}, I want to book the ${packageName} package. Please share pickup availability.`
  }
  if (serviceType) {
    return `Assalamu alaikum ${OWNER_NAME}, I'm interested in ${serviceType}. Please help me schedule a pickup.`
  }
  return `Assalamu alaikum ${OWNER_NAME}, I'd like to schedule a laundry pickup in Makkah.`
}

export default function WhatsAppButton({
  packageName,
  serviceType,
  customMessage,
  isGeneral = false,
  label = 'Schedule A Pickup',
  size = 'md',
  variant = 'gold',
  showArrow = true,
  showWhatsAppIcon = false,
  className = '',
}) {
  const href = buildWhatsAppHref(
    buildMessage({ packageName, serviceType, customMessage, isGeneral })
  )

  const sizeClasses = {
    sm: 'text-sm py-2 ps-4 pe-2 gap-2.5',
    md: 'text-[0.94rem] py-2.5 ps-5 pe-2.5 gap-3',
    lg: 'text-base py-3 ps-6 pe-3 gap-3.5',
  }

  const circleSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-9 h-9',
  }

  const variantClasses = {
    gold: {
      btn: 'bg-[#C89D46] hover:bg-[#B88D38] text-[#07241C] shadow-md shadow-[#C89D46]/25',
      circle: 'bg-[#0B3B2E] text-[#E5C170]',
    },
    emerald: {
      btn: 'bg-[#0B3B2E] hover:bg-[#125442] text-white shadow-md shadow-[#0B3B2E]/20',
      circle: 'bg-[#C89D46] text-[#07241C]',
    },
    ivory: {
      btn: 'bg-white hover:bg-[#FBF5E6] text-[#0B3B2E] border border-[#0B3B2E]/12 shadow-sm',
      circle: 'bg-[#0B3B2E] text-[#E5C170]',
    },
    glass: {
      btn: 'bg-white/14 hover:bg-white/22 text-white border border-white/25 backdrop-blur-md',
      circle: 'bg-[#E5C170] text-[#07241C]',
    },
  }

  const v = variantClasses[variant] || variantClasses.gold

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group inline-flex items-center justify-between font-semibold rounded-full
        transition-all duration-200 cursor-pointer no-underline whitespace-normal sm:whitespace-nowrap text-start
        ${sizeClasses[size]}
        ${v.btn}
        ${className}
      `}
    >
      <span className="inline-flex items-center gap-2">
        {showWhatsAppIcon && <MessageCircle size={17} strokeWidth={2.2} className="shrink-0" />}
        <span>{label}</span>
      </span>
      {showArrow && (
        <span
          className={`inline-flex items-center justify-center rounded-full shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${circleSizes[size]} ${v.circle}`}
        >
          <ArrowUpRight size={size === 'sm' ? 15 : 17} strokeWidth={2.3} />
        </span>
      )}
    </a>
  )
}
