import { useState } from 'react'
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Copy,
  Check,
  MessageCircle,
  ExternalLink,
  Expand,
} from 'lucide-react'
import {
  buildWhatsAppHref,
  OWNER_NAME,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from './WhatsAppButton'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'
import { useLightbox } from '../context/LightboxContext'
import signageImg from '../assets/afrin-laundry-signage.webp'
import qrCodeImg from '../assets/afrin-whatsapp-qr.png'

const AFRIN_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d928.6829388751847!2d39.81296526959757!3d21.40046424741113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c21b005b754d43%3A0xea78a8cd98d5bef5!2sAFRIN%20LAUNDRY!5e0!3m2!1sen!2sbd!4v1776264987350!5m2!1sen!2sbd'

const AFRIN_DIRECTIONS_LINK =
  'https://www.google.com/maps/dir/?api=1&destination=21.4004642,39.8129653'

const COPY = {
  en: {
    eyebrow: 'Find Us Easily in Makkah',
    title: 'Our Shop Location & Directions',
    sub: 'Located directly on Ibrahim Al Khalil Road in Jarham — minutes from Masjid Al-Haram & Misfalah. Or skip the trip and request free 15-minute hotel pickup.',
    badge: 'Main Store • Open 24/7',
    storeName: 'Afrin Laundry',
    landmark: 'Ibrahim Al Khalil Road, Jarham (Near Masjid Al-Haram & Misfalah)',
    address: 'Ibrahim Al Khalil Road, Jarham, Makkah, Saudi Arabia',
    hours: 'Open 24 Hours • 7 Days a Week',
    directions: 'Navigate in Google Maps',
    copyBtn: 'Copy Address',
    copiedBtn: 'Address Copied!',
    waPinBtn: 'Get Live Location Pin on WhatsApp',
    waPinMsg: `Assalamu alaikum ${OWNER_NAME}, please share your Afrin Laundry Google Maps location pin.`,
    scanLabel: 'Scan for WhatsApp',
    mapOverlay: 'Open Full Map & Directions',
  },
  ar: {
    eyebrow: 'اعثر علينا بسهولة في مكة',
    title: 'موقع المغسلة والاتجاهات',
    sub: 'نقع مباشرة على طريق إبراهيم الخليل في حي جرهم — على بُعد دقائق من المسجد الحرام والمسفلة. أو اطلب الاستلام المجاني من فندقك خلال 15 دقيقة.',
    badge: 'الفرع الرئيسي • مفتوح 24/7',
    storeName: 'مغسلة عفرين',
    landmark: 'طريق إبراهيم الخليل، حي جرهم (بالقرب من المسجد الحرام والمسفلة)',
    address: 'طريق إبراهيم الخليل، جرهم، مكة المكرمة، المملكة العربية السعودية',
    hours: 'مفتوح 24 ساعة • طوال أيام الأسبوع',
    directions: 'افتح الاتجاهات في خرائط جوجل',
    copyBtn: 'نسخ العنوان',
    copiedBtn: 'تم نسخ العنوان!',
    waPinBtn: 'اطلب الموقع عبر واتساب',
    waPinMsg: `السلام عليكم ${OWNER_NAME}، يرجى إرسال موقع مغسلة عفرين على الخريطة.`,
    scanLabel: 'امسح للواتساب',
    mapOverlay: 'افتح الخريطة والاتجاهات',
  },
}

export default function ContactAndMap() {
  const { lang } = useLang()
  const { openLightbox } = useLightbox()
  const t = COPY[lang] || COPY.en
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(t.address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback if clipboard API is unavailable
    }
  }

  return (
    <section id="locations" className="py-14 md:py-20">
      <div className="page-wrap">
        <Reveal className="mb-10 max-w-2xl">
          <div className="eyebrow-pill mb-3.5">{t.eyebrow}</div>
          <h2
            className="font-display font-bold text-[#0B3B2E] leading-tight mb-3"
            style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3rem)' }}
          >
            {t.title}
          </h2>
          <p className="text-[#4E635A] text-sm sm:text-base m-0">{t.sub}</p>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" stagger={0.1}>
          {/* Left Deep Emerald Store Card */}
          <StaggerItem className="lg:col-span-5 emerald-gradient text-white rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-[#0B3B2E]/20 ring-1 ring-[#C89D46]/25">
            <div>
              {/* Storefront Signage Preview */}
              <button
                type="button"
                onClick={() =>
                  openLightbox({
                    type: 'image',
                    src: signageImg,
                    alt: 'Afrin Laundry Makkah storefront signage on Ibrahim Al Khalil Road, Jarham',
                    title: `${t.storeName} — ${t.landmark}`,
                  })
                }
                aria-label="Preview Afrin Laundry storefront photo"
                className="group relative rounded-2xl overflow-hidden mb-5 aspect-[16/9] w-full block border border-[#E5C170]/25 shadow-md bg-[#072A20] p-0 cursor-zoom-in"
              >
                <img
                  src={signageImg}
                  alt="Afrin Laundry Makkah storefront signage on Ibrahim Al Khalil Road, Jarham"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 end-3 w-8 h-8 rounded-full bg-[#0B3B2E]/85 text-[#E5C170] backdrop-blur-sm flex items-center justify-center border border-[#E5C170]/30 transition-transform duration-200 group-hover:scale-110">
                  <Expand size={13} />
                </span>
              </button>

              <div className="eyebrow-pill-dark mb-3.5">{t.badge}</div>
              <h3 className="font-display font-bold text-3xl text-white mb-1.5">
                {t.storeName}
              </h3>
              <p className="text-[#E5C170] font-semibold text-sm mb-5 leading-snug">
                {t.landmark}
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-white/85">
                  <MapPin size={18} className="text-[#E5C170] shrink-0 mt-0.5" />
                  <span>{t.address}</span>
                </div>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="flex items-center gap-3 text-sm text-white/90 hover:text-[#E5C170] transition no-underline"
                >
                  <Phone size={17} className="text-[#E5C170] shrink-0" />
                  <span dir="ltr" className="font-semibold">
                    {PHONE_DISPLAY}
                  </span>
                </a>

                <div className="flex items-center gap-3 text-sm text-white/85">
                  <Clock size={17} className="text-[#E5C170] shrink-0" />
                  <span>{t.hours}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons + QR */}
            <div className="space-y-3 pt-4 border-t border-white/12">
              <a
                href={AFRIN_DIRECTIONS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#C89D46] hover:bg-[#B88D38] text-[#07241C] font-bold text-sm py-3 px-5 rounded-full shadow-md transition no-underline"
              >
                <Navigation size={16} />
                <span>{t.directions}</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 border border-white/15 text-white font-semibold text-xs py-2.5 px-3.5 rounded-full transition cursor-pointer"
                >
                  {copied ? (
                    <Check size={14} className="text-[#E5C170]" />
                  ) : (
                    <Copy size={14} className="text-[#E5C170]" />
                  )}
                  <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                </button>

                <a
                  href={buildWhatsAppHref(t.waPinMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 border border-white/15 text-white font-semibold text-xs py-2.5 px-3.5 rounded-full transition no-underline text-center"
                >
                  <MessageCircle size={14} className="text-[#25D366] shrink-0" />
                  <span>{t.waPinBtn}</span>
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 bg-white/8 border border-[#E5C170]/25 rounded-2xl p-2.5 px-3.5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openLightbox({
                        type: 'image',
                        src: qrCodeImg,
                        alt: 'Afrin Laundry Makkah WhatsApp QR code for instant hotel pickup',
                        title: t.scanLabel,
                      })
                    }
                    aria-label="Preview WhatsApp QR Code"
                    className="bg-white p-1 rounded-lg shrink-0 border-0 cursor-zoom-in hover:scale-105 transition-transform"
                  >
                    <img
                      src={qrCodeImg}
                      alt="Afrin Laundry Makkah WhatsApp QR code for instant hotel pickup"
                      loading="lazy"
                      decoding="async"
                      width="44"
                      height="44"
                      className="w-11 h-11 object-contain block"
                    />
                  </button>
                  <span className="text-xs font-bold text-[#E5C170] leading-tight">
                    {t.scanLabel}
                  </span>
                </div>
                <span className="text-[0.72rem] text-white/70 font-medium" dir="ltr">
                  21.4005° N, 39.8130° E
                </span>
              </div>
            </div>
          </StaggerItem>

          {/* Right Map Embed with Quick Open Pill */}
          <StaggerItem className="lg:col-span-7 relative rounded-[24px] sm:rounded-[28px] overflow-hidden border border-[#0B3B2E]/12 shadow-lg min-h-[320px] sm:min-h-[420px] bg-[#E9F3EE]">
            <iframe
              src={AFRIN_MAP_EMBED}
              className="w-full h-full min-h-[320px] sm:min-h-[420px] block"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Afrin Laundry Location Map"
            />
            <a
              href={AFRIN_DIRECTIONS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 end-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B3B2E]/95 hover:bg-[#125442] text-white text-xs font-bold shadow-xl border border-[#E5C170]/40 backdrop-blur-md transition no-underline"
            >
              <ExternalLink size={14} className="text-[#E5C170]" />
              <span>{t.mapOverlay}</span>
            </a>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  )
}
