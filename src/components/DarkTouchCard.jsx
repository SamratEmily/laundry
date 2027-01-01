import { Phone, MessageCircle, MapPin, Clock, Zap, ShieldCheck } from 'lucide-react'
import WhatsAppButton, { PHONE_DISPLAY, WHATSAPP_NUMBER } from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Instant Booking',
    title: 'Pristine cleaning with rapid collection',
    sub: 'The preferred choice for pilgrims and Makkah residents who value hygiene, speed, and reliability.',
    highlight: 'Your fresh wardrobe is just one tap away.',
    waBtn: 'WhatsApp Pickup',
    waSub: '2-min response',
    callBtn: 'Call Directly',
    callSub: 'Quick contact',
    touchHeading: 'Get in touch',
    openHeading: "When we're open",
    area: 'Serving all of Makkah',
    hours: '24/7 service every day',
    promise: '15-min fast pickup promise',
    guarantee: '100% satisfaction guarantee',
    stats: [
      { value: '12K+', label: 'Satisfied Clients' },
      { value: '15 Min', label: 'Pickup Promise' },
      { value: '24/7', label: 'Always Open' },
      { value: 'FREE', label: 'Pickup & Delivery' },
    ],
  },
  ar: {
    eyebrow: 'حجز فوري',
    title: 'تنظيف نقي مع استلام سريع',
    sub: 'الخيار المفضل للحجاج والمقيمين في مكة الباحثين عن النظافة والسرعة والموثوقية.',
    highlight: 'ملابسك النظيفة على بُعد لمسة واحدة فقط.',
    waBtn: 'استلام عبر واتساب',
    waSub: 'رد خلال دقيقتين',
    callBtn: 'اتصل مباشرة',
    callSub: 'تواصل سريع',
    touchHeading: 'تواصل معنا',
    openHeading: 'ساعات العمل',
    area: 'نخدم جميع أحياء مكة',
    hours: 'خدمة 24/7 كل يوم',
    promise: 'وعد الاستلام خلال 15 دقيقة',
    guarantee: 'ضمان الرضا 100%',
    stats: [
      { value: '+12K', label: 'عميل سعيد' },
      { value: '15 دقيقة', label: 'وعد الاستلام' },
      { value: '24/7', label: 'مفتوح دائماً' },
      { value: 'مجاني', label: 'الاستلام والتوصيل' },
    ],
  },
}

export default function DarkTouchCard() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="touch" className="bg-[#F0F4F1] border-t border-[#0B241A]/6">
      <div className="section-shell">
        <div className="obsidian-surface text-white rounded-3xl px-6 py-12 sm:px-12 sm:py-14 text-center border border-white/10 shadow-2xl">
          <span className="inline-block text-[0.72rem] font-bold tracking-[0.18em] uppercase text-[#E8CE88] mb-3">
            {t.eyebrow}
          </span>
          <h2
            className="font-display font-bold text-white leading-tight mb-3"
            style={{ fontSize: 'clamp(1.75rem, 4.5vw, 2.6rem)' }}
          >
            {t.title}
          </h2>
          <p className="text-white/75 max-w-xl mx-auto text-sm sm:text-base mb-1.5">
            {t.sub}
          </p>
          <p className="text-[#4ADE80] font-semibold text-sm sm:text-base mb-8">
            {t.highlight}
          </p>

          {/* Side-by-side CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-[520px] mx-auto mb-10">
            <WhatsAppButton
              isGeneral
              label={t.waBtn}
              sublabel={t.waSub}
              size="lg"
              variant="primary"
              className="w-full sm:flex-1"
            />
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white font-semibold rounded-xl px-6 py-3.5 transition no-underline"
            >
              <Phone size={18} className="text-[#E8CE88] shrink-0" />
              <span className="flex flex-col leading-tight text-start">
                <span className="text-base">{t.callBtn}</span>
                <span className="text-[0.72rem] font-normal text-white/70">{t.callSub}</span>
              </span>
            </a>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[700px] mx-auto border-y border-white/10 py-7 mb-9 text-start">
            <div className="space-y-2.5">
              <h3 className="text-[#E8CE88] font-bold text-xs uppercase tracking-widest mb-3">
                {t.touchHeading}
              </h3>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <MessageCircle size={15} className="text-[#4ADE80] shrink-0" />
                <span dir="ltr">WhatsApp: {PHONE_DISPLAY}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <Phone size={15} className="text-[#4ADE80] shrink-0" />
                <span dir="ltr">Call: {PHONE_DISPLAY}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <MapPin size={15} className="text-[#E8CE88] shrink-0" />
                <span>{t.area}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-[#E8CE88] font-bold text-xs uppercase tracking-widest mb-3">
                {t.openHeading}
              </h3>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <Clock size={15} className="text-[#4ADE80] shrink-0" />
                <span>{t.hours}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <Zap size={15} className="text-[#E8CE88] shrink-0" />
                <span>{t.promise}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <ShieldCheck size={15} className="text-[#4ADE80] shrink-0" />
                <span>{t.guarantee}</span>
              </div>
            </div>
          </div>

          {/* 4-Column Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-[820px] mx-auto">
            {t.stats.map((s) => (
              <div
                key={s.label}
                className="bg-white/[0.05] border border-white/10 rounded-2xl py-5 px-4"
              >
                <div className="font-display font-bold text-[#E8CE88] text-2xl sm:text-3xl leading-tight">
                  {s.value}
                </div>
                <div className="text-white/70 text-xs font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
