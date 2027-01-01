import { Phone, MessageCircle, MapPin, Clock, Truck, ExternalLink, CheckCircle2, Star } from 'lucide-react'
import WhatsAppButton, { PHONE_DISPLAY, WHATSAPP_NUMBER } from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const AFRIN_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d928.6829388751847!2d39.81296526959757!3d21.40046424741113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c21b005b754d43%3A0xea78a8cd98d5bef5!2sAFRIN%20LAUNDRY!5e0!3m2!1sen!2sbd!4v1776264987350!5m2!1sen!2sbd'

const AFRIN_MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=21.4004642,39.8129653'

const COPY = {
  en: {
    eyebrow: 'Contact & Location',
    heading: 'Ready for a pickup? Get in touch!',
    lead: 'Available 24/7 across Makkah Al-Mukarramah — reach us by WhatsApp or phone for immediate dispatch.',
    pill: 'Available 24/7',
    callLabel: 'CALL DIRECTLY',
    waLabel: 'WHATSAPP CHAT',
    areaLabel: 'SERVICE AREA',
    areaValue: 'Makkah Al-Mukarramah, KSA',
    trusted: 'Trusted by 12,000+ guests',
    rapidTitle: 'Rapid Response',
    rapidDesc: 'Our rider reaches your hotel lobby in 15–30 minutes across Makkah.',
    freeTitle: 'No-Cost Transport',
    freeDesc: 'Free doorstep pickup and delivery on every order — zero hidden charges.',
    scheduleBtn: 'Schedule Your Pickup',
    callNowBtn: 'Call Now',
    trustItems: ['Always open', 'Elite quality', 'Highly rated'],
    mapHeading: 'Visit or locate our Makkah facility',
    openMapsBtn: 'Open AFRIN LAUNDRY in Google Maps',
  },
  ar: {
    eyebrow: 'تواصل معنا والموقع',
    heading: 'هل أنت مستعد للاستلام؟ تواصل معنا!',
    lead: 'متاحون على مدار الساعة في جميع أنحاء مكة المكرمة — تواصل معنا عبر واتساب أو الهاتف.',
    pill: 'متاح 24/7',
    callLabel: 'اتصال مباشر',
    waLabel: 'محادثة واتساب',
    areaLabel: 'منطقة الخدمة',
    areaValue: 'مكة المكرمة، المملكة العربية السعودية',
    trusted: 'موثوق من أكثر من 12,000 ضيف',
    rapidTitle: 'استجابة سريعة',
    rapidDesc: 'يصل مندوبنا إلى لوبي فندقك خلال 15 إلى 30 دقيقة في جميع أنحاء مكة.',
    freeTitle: 'توصيل مجاني بالكامل',
    freeDesc: 'استلام وتوصيل مجاني لكل طلب دون أي رسوم خفية.',
    scheduleBtn: 'احجز موعد الاستلام',
    callNowBtn: 'اتصل الآن',
    trustItems: ['مفتوح دائماً', 'جودة فائقة', 'تقييم عالٍ'],
    mapHeading: 'موقعنا في مكة المكرمة',
    openMapsBtn: 'افتح AFRIN LAUNDRY في خرائط جوجل',
  },
}

export default function ContactAndMap() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <>
      <section id="contact" className="bg-[#F8FAF8] border-t border-[#0B241A]/6">
        <div className="section-shell">
          <div className="text-center mb-12">
            <span className="section-eyebrow mb-4">{t.eyebrow}</span>
            <h2 className="section-title mb-3">{t.heading}</h2>
            <p className="section-lead mx-auto">{t.lead}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Emerald Contact Card */}
            <div className="lg:col-span-6 emerald-gradient text-white rounded-3xl p-7 sm:p-9 flex flex-col justify-between shadow-lg">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white text-xs font-bold px-3.5 py-1.5 rounded-full mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
                  {t.pill}
                </div>

                <div className="space-y-3.5 mb-7">
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="flex items-center gap-4 bg-white/10 hover:bg-white/16 border border-white/12 rounded-2xl p-4 transition no-underline text-white"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-[#E8CE88]" />
                    </div>
                    <div>
                      <div className="text-[0.68rem] font-bold tracking-widest uppercase text-white/75">
                        {t.callLabel}
                      </div>
                      <div className="text-base sm:text-lg font-bold" dir="ltr">
                        {PHONE_DISPLAY}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-white/10 hover:bg-white/16 border border-white/12 rounded-2xl p-4 transition no-underline text-white"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MessageCircle size={18} className="text-[#4ADE80]" />
                    </div>
                    <div>
                      <div className="text-[0.68rem] font-bold tracking-widest uppercase text-white/75">
                        {t.waLabel}
                      </div>
                      <div className="text-base sm:text-lg font-bold" dir="ltr">
                        {PHONE_DISPLAY}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 bg-white/10 border border-white/12 rounded-2xl p-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-[#E8CE88]" />
                    </div>
                    <div>
                      <div className="text-[0.68rem] font-bold tracking-widest uppercase text-white/75">
                        {t.areaLabel}
                      </div>
                      <div className="text-sm sm:text-base font-bold">{t.areaValue}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[#E8CE88] font-semibold text-sm pt-4 border-t border-white/15">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span>{t.trusted}</span>
              </div>
            </div>

            {/* Right Service Promise & Direct Action Card */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="modern-card rounded-3xl p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#E8F5EC] text-[#114232] flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0D1F17] mb-1">{t.rapidTitle}</h3>
                  <p className="text-[#4A5D54] text-sm m-0 leading-relaxed">{t.rapidDesc}</p>
                </div>
              </div>

              <div className="modern-card rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-[#E8F5EC] text-[#114232] flex items-center justify-center shrink-0">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#0D1F17] mb-1">{t.freeTitle}</h3>
                    <p className="text-[#4A5D54] text-sm m-0 leading-relaxed">{t.freeDesc}</p>
                  </div>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row gap-3 mb-5">
                    <WhatsAppButton
                      isGeneral
                      label={t.scheduleBtn}
                      size="md"
                      variant="primary"
                      className="flex-1"
                    />
                    <a
                      href={`tel:+${WHATSAPP_NUMBER}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F8FAF8] text-[#114232] border border-[#114232]/20 font-semibold text-[0.95rem] transition no-underline"
                    >
                      <Phone size={17} />
                      <span>{t.callNowBtn}</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#4A5D54] pt-4 border-t border-[#0B241A]/8">
                    {t.trustItems.map((item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-[#16A34A]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Obsidian Map Band (isolated stacking context so sticky header z-50 always stays on top) */}
      <section id="map" className="relative z-0 bg-[#0B241A] pt-14 pb-10 px-5">
        <div className="max-w-[920px] mx-auto text-center">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-6">
            {t.mapHeading}
          </h3>

          <div className="relative z-0 rounded-3xl overflow-hidden border border-white/12 shadow-2xl bg-[#114232] mb-6">
            <iframe
              src={AFRIN_MAP_EMBED}
              className="w-full h-[360px] sm:h-[400px] block"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AFRIN LAUNDRY Location Map"
            />
          </div>

          <a
            href={AFRIN_MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-6 py-3.5 rounded-xl text-sm sm:text-base transition no-underline shadow-md"
          >
            <MapPin size={17} />
            <span>{t.openMapsBtn}</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </section>
    </>
  )
}
