import { useState } from 'react'
import { ArrowUpRight, Phone, MapPin, Clock, MessageCircle, QrCode } from 'lucide-react'
import WhatsAppButton, {
  buildWhatsAppHref,
  OWNER_NAME,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'
import { useLightbox } from '../context/LightboxContext'
import { Reveal } from './MotionPrimitives'
import logoIcon from '../assets/afrin-logo.png'
import qrCodeImg from '../assets/afrin-whatsapp-qr.png'

const COPY = {
  en: {
    formEyebrow: 'Schedule A Pickup',
    formTitle: 'Book Now',
    formSub:
      'Get in touch with our team for easy, reliable 24/7 laundry pickup tailored to your stay in Makkah.',
    nameLabel: 'Your name',
    namePh: 'e.g. Mohammed Salman',
    phoneLabel: 'Phone number',
    phonePh: 'e.g. +966 55 593 6534',
    hotelLabel: 'Hotel name & room',
    hotelPh: 'e.g. Hilton Makkah Convention, Room 412',
    msgLabel: 'Your message (Optional)',
    msgPh: 'e.g. 1 Ihram set + 3 thobes, express pickup...',
    submitBtn: 'Submit Information on WhatsApp',
    calloutTitle: 'Prefer an Instant Call or Chat?',
    calloutDesc: `Call us at ${PHONE_DISPLAY} or fill out our form, and our team will contact you immediately.`,
    calloutHours: '24/7 Express Support • En / Ar / Ur',
    qrTitle: 'Scan for Instant WhatsApp',
    qrSub: 'Point your phone camera to book free pickup directly with Afrin Laundry.',
    brand: 'Afrin Laundry',
    address: 'Ibrahim Al Khalil Road, Jarham, Makkah, Saudi Arabia',
    contactBtn: 'Contact Us',
    servicesHeading: 'Services',
    services: [
      'Dry Cleaning',
      'Wash & Fold',
      'Ironing & Pressing',
      'Pure Ihram Care',
      'Stain Removal',
      'Pickup & Delivery Service',
    ],
    quickHeading: 'Quick Links',
    quickLinks: [
      { label: 'Home', href: '#top' },
      { label: 'Services', href: '#services' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'About Us', href: '#about' },
      { label: 'Testimonials', href: '#reviews' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Locations', href: '#locations' },
    ],
    rights: 'All Rights Reserved.',
    terms: 'Terms',
    privacy: 'Privacy',
  },
  ar: {
    formEyebrow: 'احجز استلاماً',
    formTitle: 'احجز الآن',
    formSub:
      'تواصل مع فريقنا لخدمة استلام وتوصيل سهلة وموثوقة على مدار الساعة تناسب إقامتك في مكة.',
    nameLabel: 'الاسم الكامل',
    namePh: 'مثال: محمد سلمان',
    phoneLabel: 'رقم الجوال',
    phonePh: 'مثال: +966 55 593 6534',
    hotelLabel: 'اسم الفندق ورقم الغرفة',
    hotelPh: 'مثال: هيلتون مكة، غرفة 412',
    msgLabel: 'ملاحظات إضافية (اختياري)',
    msgPh: 'مثال: طقم إحرام + 3 ثياب، استلام سريع...',
    submitBtn: 'إرسال الطلب عبر واتساب',
    calloutTitle: 'تفضل الاتصال المباشر؟',
    calloutDesc: `اتصل بنا على ${PHONE_DISPLAY} أو املأ النموذج وسيتواصل معك فريقنا فوراً.`,
    calloutHours: 'دعم فوري 24/7 • عربي / إنجليزي / أوردو',
    qrTitle: 'امسح الكود للتواصل عبر واتساب',
    qrSub: 'وجّه كاميرا هاتفك لحجز الاستلام المجاني مباشرة مع مغسلة عفرين.',
    brand: 'مغسلة عفرين',
    address: 'طريق إبراهيم الخليل، جرهم، مكة المكرمة، المملكة العربية السعودية',
    contactBtn: 'تواصل معنا',
    servicesHeading: 'الخدمات',
    services: [
      'التنظيف الجاف',
      'الغسيل والطي',
      'الكي والضغط بالبخار',
      'العناية النقية بالإحرام',
      'إزالة البقع الصعبة',
      'خدمة الاستلام والتوصيل',
    ],
    quickHeading: 'روابط سريعة',
    quickLinks: [
      { label: 'الرئيسية', href: '#top' },
      { label: 'الخدمات', href: '#services' },
      { label: 'الأسعار', href: '#pricing' },
      { label: 'من نحن', href: '#about' },
      { label: 'آراء العملاء', href: '#reviews' },
      { label: 'الأسئلة الشائعة', href: '#faq' },
      { label: 'مواقعنا', href: '#locations' },
    ],
    rights: 'جميع الحقوق محفوظة.',
    terms: 'الشروط',
    privacy: 'الخصوصية',
  },
}

export default function Footer() {
  const { lang } = useLang()
  const { openLightbox } = useLightbox()
  const t = COPY[lang] || COPY.en
  const [form, setForm] = useState({
    name: '',
    phone: '',
    hotel: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines = [
      `Assalamu alaikum ${OWNER_NAME}, I would like to schedule a laundry pickup:`,
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.hotel.trim() ? `Hotel: ${form.hotel.trim()}` : null,
      form.message.trim() ? `Notes: ${form.message.trim()}` : null,
    ].filter(Boolean)
    window.open(buildWhatsAppHref(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <footer id="contact" className="pt-6 pb-24 sm:pb-8">
      <div className="page-wrap">
        <div className="emerald-gradient text-white rounded-[26px] sm:rounded-[32px] md:rounded-[40px] p-5 sm:p-10 md:p-14 shadow-2xl shadow-[#0B3B2E]/25 overflow-hidden relative">
          <div
            className="pointer-events-none absolute -top-28 -start-28 w-96 h-96 rounded-full opacity-18 blur-3xl"
            style={{ background: 'radial-gradient(circle, #E5C170 0%, transparent 70%)' }}
          />

          <div className="relative z-10">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-7 pb-14 mb-12 border-b border-white/12 items-stretch">
              <div className="lg:col-span-7 bg-white text-[#0E1B16] rounded-[26px] p-6 sm:p-8 shadow-2xl">
                <div className="eyebrow-pill mb-3">{t.formEyebrow}</div>
                <h2 className="font-display font-bold text-3xl text-[#0B3B2E] mb-2">
                  {t.formTitle}
                </h2>
                <p className="text-[#4E635A] text-sm mb-6">{t.formSub}</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pickup-name" className="block text-xs font-bold text-[#0B3B2E] mb-1.5">
                        {t.nameLabel}
                      </label>
                      <input
                        id="pickup-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t.namePh}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#0B3B2E]/14 text-sm text-[#0E1B16] placeholder-[#4E635A]/65 focus:outline-none focus:border-[#C89D46] focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="pickup-phone" className="block text-xs font-bold text-[#0B3B2E] mb-1.5">
                        {t.phoneLabel}
                      </label>
                      <input
                        id="pickup-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder={t.phonePh}
                        dir="ltr"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#0B3B2E]/14 text-sm text-[#0E1B16] placeholder-[#4E635A]/65 focus:outline-none focus:border-[#C89D46] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pickup-hotel" className="block text-xs font-bold text-[#0B3B2E] mb-1.5">
                      {t.hotelLabel}
                    </label>
                    <input
                      id="pickup-hotel"
                      type="text"
                      required
                      value={form.hotel}
                      onChange={(e) => setForm({ ...form, hotel: e.target.value })}
                      placeholder={t.hotelPh}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#0B3B2E]/14 text-sm text-[#0E1B16] placeholder-[#4E635A]/65 focus:outline-none focus:border-[#C89D46] focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="pickup-msg" className="block text-xs font-bold text-[#0B3B2E] mb-1.5">
                      {t.msgLabel}
                    </label>
                    <textarea
                      id="pickup-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t.msgPh}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#0B3B2E]/14 text-sm text-[#0E1B16] placeholder-[#4E635A]/65 focus:outline-none focus:border-[#C89D46] focus:bg-white transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-between bg-[#C89D46] hover:bg-[#B88D38] text-[#07241C] font-bold text-sm sm:text-base py-3 ps-6 pe-3 rounded-full shadow-lg shadow-[#C89D46]/25 transition cursor-pointer border-0"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle size={18} />
                      <span>{t.submitBtn}</span>
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#0B3B2E] text-[#E5C170] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={16} />
                    </span>
                  </button>
                </form>
              </div>

              <div className="lg:col-span-5 rounded-[26px] bg-white/[0.07] border border-[#E5C170]/25 p-7 sm:p-9 flex flex-col justify-between backdrop-blur-md">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C170]/15 text-[#E5C170] text-xs font-bold mb-6">
                    <Clock size={14} />
                    <span>{t.calloutHours}</span>
                  </div>

                  <h3 className="font-display font-bold text-3xl text-white leading-tight mb-4">
                    {t.calloutTitle}
                  </h3>
                  <p className="text-white/80 text-base leading-relaxed mb-6">
                    {t.calloutDesc}
                  </p>

                  <div className="rounded-2xl bg-white/[0.08] border border-[#E5C170]/30 p-4 mb-6 flex flex-col sm:flex-row items-center text-center sm:text-start gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox({
                          type: 'image',
                          src: qrCodeImg,
                          alt: 'Afrin Laundry Makkah WhatsApp QR Code',
                          title: t.qrTitle,
                        })
                      }
                      aria-label="Preview WhatsApp QR Code"
                      className="bg-white p-2 rounded-xl shadow-md shrink-0 ring-2 ring-[#E5C170]/50 border-0 cursor-zoom-in hover:scale-105 transition-transform"
                    >
                      <img
                        src={qrCodeImg}
                        alt="Afrin Laundry Makkah WhatsApp QR Code"
                        loading="lazy"
                        decoding="async"
                        width="112"
                        height="112"
                        className="w-24 h-24 sm:w-28 sm:h-28 object-contain block"
                      />
                    </button>
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-[#E5C170] text-xs font-bold uppercase tracking-wider mb-1">
                        <QrCode size={14} />
                        <span>WhatsApp QR</span>
                      </div>
                      <div className="font-bold text-white text-sm sm:text-base leading-snug mb-1">
                        {t.qrTitle}
                      </div>
                      <p className="text-white/75 text-xs leading-relaxed m-0">
                        {t.qrSub}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/15 text-white transition no-underline"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Phone size={18} className="text-[#E5C170]" />
                      <span dir="ltr" className="font-bold text-lg">
                        {PHONE_DISPLAY}
                      </span>
                    </span>
                    <ArrowUpRight size={18} className="text-[#E5C170]" />
                  </a>

                  <WhatsAppButton
                    isGeneral
                    label={t.contactBtn}
                    size="lg"
                    variant="gold"
                    className="w-full"
                  />
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
              <div className="md:col-span-5 space-y-4">
                <a href="#top" className="inline-flex items-center gap-3 no-underline">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B3B2E] overflow-hidden ring-1 ring-[#E5C170]/50 shadow-md flex items-center justify-center">
                    <img
                      src={logoIcon}
                      alt={`${t.brand} Makkah Logo`}
                      loading="lazy"
                      decoding="async"
                      width="48"
                      height="48"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-white leading-tight">
                      {t.brand}
                    </div>
                    <div className="text-[0.65rem] font-bold tracking-[0.22em] uppercase text-[#E5C170]">
                      MAKKAH AL-MUKARRAMAH
                    </div>
                  </div>
                </a>

                <div className="space-y-2.5 pt-2 text-sm text-white/75">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-[#E5C170] shrink-0 mt-0.5" />
                    <span>{t.address}</span>
                  </div>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="flex items-center gap-2.5 text-white/85 hover:text-[#E5C170] transition no-underline"
                  >
                    <Phone size={15} className="text-[#E5C170] shrink-0" />
                    <span dir="ltr">{PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-4">
                <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#E5C170] mb-4">
                  {t.servicesHeading}
                </h4>
                <ul className="space-y-2.5 list-none p-0 m-0">
                  {t.services.map((srv) => (
                    <li key={srv}>
                      <a
                        href="#services"
                        className="text-sm text-white/75 hover:text-[#E5C170] transition no-underline"
                      >
                        {srv}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <nav aria-label="Quick links" className="md:col-span-3">
                <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#E5C170] mb-4">
                  {t.quickHeading}
                </h4>
                <ul className="space-y-2.5 list-none p-0 m-0">
                  {t.quickLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-sm text-white/75 hover:text-[#E5C170] transition no-underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
              <p className="m-0">
                © {new Date().getFullYear()} {t.brand}. {t.rights}
              </p>
              <div className="flex items-center gap-5">
                <a href="#top" className="text-white/60 hover:text-[#E5C170] transition no-underline">
                  {t.terms}
                </a>
                <a href="#top" className="text-white/60 hover:text-[#E5C170] transition no-underline">
                  {t.privacy}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
