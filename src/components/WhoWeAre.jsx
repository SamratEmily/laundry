import { useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowUpRight } from 'lucide-react'
import WhatsAppButton, { PHONE_DISPLAY, WHATSAPP_NUMBER } from './WhatsAppButton'
import { Reveal } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Who We Are',
    title: "Makkah's Most Trusted Laundry Experts",
    callPrefix: 'Call At',
    scheduleBtn: 'Schedule A Call',
    tabs: [
      {
        num: '01',
        label: 'Care in Every Stitch',
        text: "At Afrin Laundry, we treat every garment with genuine care — from the moment we pick it up at your hotel to the second it's delivered crisp and fresh to your door.",
      },
      {
        num: '02',
        label: 'Effortless Convenience',
        text: 'We take the hassle completely out of laundry during your Hajj, Umrah, or stay in Makkah — with swift 15-minute pickup, expert cleaning, and doorstep delivery that fits your schedule.',
      },
      {
        num: '03',
        label: 'All-in-One Solution',
        text: "Afrin Laundry is Makkah's go-to laundry solution — combining separate hygienic washing, fragrance-free Ihram care, flexible pickup, and reliable 24/7 delivery in one place.",
      },
    ],
  },
  ar: {
    eyebrow: 'من نحن',
    title: 'خبراء الغسيل الأكثر موثوقية في مكة المكرمة',
    callPrefix: 'اتصل على',
    scheduleBtn: 'احجز مكالمة',
    tabs: [
      {
        num: '01',
        label: 'عناية بكل قطعة',
        text: 'في مغسلة عفرين، نعتني بكل قطعة ملابس بأقصى درجات الدقة — من لحظة استلامها من فندقك وحتى إعادتها نظيفة ومنعشة إلى باب غرفتك.',
      },
      {
        num: '02',
        label: 'راحة بلا عناء',
        text: 'نرفع عنك عبء الغسيل تماماً خلال رحلة الحج أو العمرة أو إقامتك في مكة — باستلام سريع خلال 15 دقيقة وتنظيف احترافي وتوصيل يناسب جدولك.',
      },
      {
        num: '03',
        label: 'حل متكامل 24/7',
        text: 'مغسلة عفرين هي خيارك الأول في مكة — تجمع بين الغسيل المنفصل الصحي، العناية النقية بالإحرام، الاستلام المرن، والتوصيل الموثوق على مدار الساعة.',
      },
    ],
  },
}

export default function WhoWeAre() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en
  const [active, setActive] = useState(0)

  return (
    <section id="about" className="py-14 md:py-20">
      <div className="page-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <div className="eyebrow-pill mb-5">{t.eyebrow}</div>
            <h2
              className="font-display font-bold text-[#0B3B2E] leading-[1.12] tracking-tight mb-7"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)' }}
            >
              {t.title}
            </h2>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="group inline-flex items-center justify-center gap-2.5 bg-[#0B3B2E] hover:bg-[#125442] text-white font-semibold text-sm py-3 px-5 rounded-full shadow-md shadow-[#0B3B2E]/15 transition no-underline w-full sm:w-auto"
              >
                <Phone size={15} className="text-[#E5C170] shrink-0" />
                <span>{t.callPrefix}</span>
                <span dir="ltr" className="text-[#E5C170] font-bold">
                  {PHONE_DISPLAY}
                </span>
              </a>

              <WhatsAppButton
                isGeneral
                label={t.scheduleBtn}
                size="md"
                variant="ivory"
                className="w-full sm:w-auto"
              />
            </div>
          </Reveal>

          {/* Right Column: Interactive 01 / 02 / 03 Numbered Tabs */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="bg-white rounded-[28px] p-6 sm:p-9 border border-[#0B3B2E]/10 shadow-xl shadow-[#0B3B2E]/6">
              {/* Tab Pills */}
              <div className="flex flex-wrap items-center gap-2.5 mb-7 pb-5 border-b border-[#0B3B2E]/8">
                {t.tabs.map((tab, idx) => {
                  const isSelected = idx === active
                  return (
                    <button
                      key={tab.num}
                      type="button"
                      onClick={() => setActive(idx)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-[#0B3B2E] text-white border-[#0B3B2E] shadow-md'
                          : 'bg-[#FAF9F5] text-[#4E635A] border-[#0B3B2E]/10 hover:border-[#C89D46]'
                      }`}
                    >
                      <span
                        className={`text-xs font-extrabold ${
                          isSelected ? 'text-[#E5C170]' : 'text-[#C89D46]'
                        }`}
                      >
                        {tab.num}
                      </span>
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Active Statement */}
              <div className="min-h-[120px] flex items-center">
                <AnimatePresence mode="wait">
                  <Motion.div
                    key={`${active}-${lang}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="w-full"
                  >
                    <p className="text-[#0E1B16] text-lg sm:text-[1.22rem] leading-relaxed font-medium m-0">
                      {t.tabs[active].text}
                    </p>
                  </Motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Gold Accent Line */}
              <div className="mt-6 pt-5 border-t border-[#0B3B2E]/8 flex items-center justify-between text-xs font-semibold text-[#4E635A]">
                <span>Afrin Laundry • 24/7 Service</span>
                <a
                  href="#services"
                  className="inline-flex items-center gap-1 text-[#0B3B2E] hover:text-[#C89D46] no-underline transition-colors"
                >
                  <span>0{active + 1} / 03</span>
                  <ArrowUpRight size={14} className="text-[#C89D46]" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
