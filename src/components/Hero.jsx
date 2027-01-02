import { useState, useEffect } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ShieldCheck, Clock, Star, MapPin, Expand } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'
import { useLightbox } from '../context/LightboxContext'
import heroImg1 from '../assets/afrin-laundry-team.webp'
import heroImg2 from '../assets/afrin-laundry-signage.webp'
import heroImg3 from '../assets/ihram-care.webp'
import heroImg4 from '../assets/delivery_pickup.webp'

const COPY = {
  en: {
    pill: '24/7 Luxury Hotel Laundry • Makkah Al-Mukarramah',
    btnServices: 'Our Services',
    btnPickup: 'Schedule A Pickup',
    trustBadges: [
      { icon: Clock, text: '15-Min Pickup' },
      { icon: ShieldCheck, text: 'Separate Hygienic Wash' },
      { icon: Star, text: '4.9★ Rated (12,000+ Pilgrims)' },
      { icon: MapPin, text: 'Ibrahim Al Khalil Rd, Makkah', href: '#locations' },
    ],
    slides: [
      {
        tab: 'Trusted Services',
        tag: '01',
        titleWhite: 'Afrin Laundry',
        titleGold: 'Makkah Service',
        desc: 'Makkah’s most trusted hotel & residential laundry service — crisp garments, separate hygienic wash cycles, and free doorstep pickup.',
        img: heroImg1,
        alt: 'Afrin Laundry Makkah team providing 24/7 express hotel laundry service near Masjid Al-Haram',
      },
      {
        tab: 'Fresh Laundry',
        tag: '02',
        titleWhite: 'Fresh Laundry',
        titleGold: 'Delivered Fast.',
        desc: 'Same-day wash, steam pressing, and neat packaging returned right to your hotel room or lobby so you can focus on worship.',
        img: heroImg2,
        alt: 'Afrin Laundry Makkah storefront on Ibrahim Al Khalil Road near Misfalah and Haram',
      },
      {
        tab: 'Special Care',
        tag: '03',
        titleWhite: 'Separate Washing &',
        titleGold: 'Pure Ihram Care',
        desc: 'Every customer’s order is washed individually with 100% fragrance-free, gentle detergents tailored for sacred Ihram, thobes, and abayas.',
        img: heroImg3,
        alt: 'Fragrance-free Ihram washing and delicate thobe and abaya care in Makkah',
      },
      {
        tab: 'Fast Pickup & Delivery',
        tag: '04',
        titleWhite: 'Doorstep Pickup',
        titleGold: 'in Minutes',
        desc: 'Free express collection across Clock Tower, Jabal Omar, Ajyad, Aziziyah, and Misfalah — operating 24 hours a day, 7 days a week.',
        img: heroImg4,
        alt: 'Free 15-minute hotel laundry pickup and delivery across Clock Tower, Jabal Omar, and Ajyad in Makkah',
      },
    ],
  },
  ar: {
    pill: 'خدمة غسيل فندقية فاخرة 24/7 • مكة المكرمة',
    btnServices: 'خدماتنا',
    btnPickup: 'احجز استلاماً مجانياً',
    trustBadges: [
      { icon: Clock, text: 'استلام خلال 15 دقيقة' },
      { icon: ShieldCheck, text: 'غسيل منفصل وصحي' },
      { icon: Star, text: 'تقييم 4.9★ (+12,000 حاج)' },
      { icon: MapPin, text: 'طريق إبراهيم الخليل، مكة', href: '#locations' },
    ],
    slides: [
      {
        tab: 'خدمات موثوقة',
        tag: '01',
        titleWhite: 'مغسلة عفرين',
        titleGold: 'خدمة مكة الفاخرة',
        desc: 'خدمة الغسيل الأكثر موثوقية للحجاج والمقيمين في مكة — غسيل منفصل وصحي واستلام وتوصيل مجاني من باب فندقك.',
        img: heroImg1,
        alt: 'فريق مغسلة عفرين في مكة المكرمة لخدمة غسيل الفنادق على مدار الساعة بالقرب من الحرم',
      },
      {
        tab: 'غسيل منعش',
        tag: '02',
        titleWhite: 'ملابس نظيفة',
        titleGold: 'تصل بسرعة فائقة.',
        desc: 'غسيل وكي بالبخار وتغليف أنيق يعود إليك في نفس اليوم لتتفرغ تماماً لعبادتك وراحتك.',
        img: heroImg2,
        alt: 'واجهة مغسلة عفرين في مكة على طريق إبراهيم الخليل بالقرب من المسفلة والحرم',
      },
      {
        tab: 'عناية خاصة',
        tag: '03',
        titleWhite: 'غسيل منفصل و',
        titleGold: 'عناية نقية بالإحرام',
        desc: 'يُغسل طلب كل عميل بشكل منفصل تماماً باستخدام منظفات لطيفة وخالية من العطور للإحرام والثياب والعباءات.',
        img: heroImg3,
        alt: 'غسيل إحرام خالٍ من العطور وعناية خاصة بالثياب والعباءات في مكة المكرمة',
      },
      {
        tab: 'استلام وتوصيل سريع',
        tag: '04',
        titleWhite: 'استلام من بابك',
        titleGold: 'خلال دقائق',
        desc: 'تغطية سريعة ومجانية لبرج الساعة وجبل عمر وأجياد والعزيزية والمسفلة على مدار 24 ساعة طوال الأسبوع.',
        img: heroImg4,
        alt: 'استلام وتوصيل غسيل مجاني خلال 15 دقيقة لفنادق برج الساعة وجبل عمر وأجياد في مكة',
      },
    ],
  },
}

export default function Hero() {
  const { lang } = useLang()
  const { openLightbox } = useLightbox()
  const t = COPY[lang] || COPY.en
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % t.slides.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused, t.slides.length])

  const current = t.slides[active] || t.slides[0]

  return (
    <section id="top" className="pt-3 pb-10 md:pt-4 md:pb-14">
      <div className="page-wrap">
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative rounded-[24px] md:rounded-[36px] overflow-hidden bg-[#072A20] min-h-[540px] md:min-h-[650px] flex flex-col justify-between shadow-2xl shadow-[#0B3B2E]/20"
        >
          {/* Animated Background Image */}
          <AnimatePresence mode="wait">
            <Motion.div
              key={active}
              initial={{ opacity: 0.35, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <img
                src={current.img}
                alt={current.alt || current.tab}
                loading="eager"
                fetchPriority={active === 0 ? 'high' : 'auto'}
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              {/* Editorial Luxury Deep Emerald Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(105deg, rgba(7, 36, 28, 0.90) 0%, rgba(11, 59, 46, 0.68) 46%, rgba(7, 36, 28, 0.22) 100%)',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(7, 36, 28, 0.2) 0%, rgba(7, 36, 28, 0.15) 55%, rgba(7, 36, 28, 0.88) 100%)',
                }}
              />
            </Motion.div>
          </AnimatePresence>

          {/* Preview Current Hero Photo Button */}
          <button
            type="button"
            onClick={() =>
              openLightbox({
                type: 'image',
                src: current.img,
                alt: current.alt || current.tab,
                title: `${current.titleWhite} ${current.titleGold}`,
              })
            }
            aria-label={`Preview ${current.tab} photo`}
            className="absolute top-4 end-4 sm:top-6 sm:end-6 z-20 w-10 h-10 rounded-full bg-[#07241C]/70 hover:bg-[#C89D46] text-[#E5C170] hover:text-[#07241C] backdrop-blur-md border border-[#E5C170]/35 flex items-center justify-center transition cursor-pointer shadow-lg"
          >
            <Expand size={15} />
          </button>

          {/* Top Content Area */}
          <div className="relative z-10 px-5 pt-7 pb-6 sm:px-10 md:px-14 md:pt-14 max-w-3xl">
            {/* Eyebrow Pill */}
            <div className="eyebrow-pill-dark mb-5 text-[0.66rem] sm:text-[0.72rem]">
              <ShieldCheck size={13} className="shrink-0" />
              <span>{t.pill}</span>
            </div>

            {/* Slide Headline & Copy */}
            <AnimatePresence mode="wait">
              <Motion.div
                key={`copy-${active}-${lang}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <h1
                  className="font-display font-bold text-white leading-[1.06] tracking-tight mb-5"
                  style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.4rem)' }}
                >
                  <span className="block">{current.titleWhite}</span>
                  <span className="block text-[#E5C170]">{current.titleGold}</span>
                </h1>

                <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                  {current.desc}
                </p>
              </Motion.div>
            </AnimatePresence>

            {/* Dual Pill CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-7">
              <a
                href="#services"
                className="group inline-flex items-center justify-between gap-3.5 bg-[#C89D46] hover:bg-[#B88D38] text-[#07241C] font-semibold text-sm sm:text-base py-2.5 sm:py-3 ps-5 sm:ps-6 pe-2.5 sm:pe-3 rounded-full shadow-lg shadow-[#C89D46]/25 transition-all no-underline w-full sm:w-auto"
              >
                <span>{t.btnServices}</span>
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0B3B2E] text-[#E5C170] inline-flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={16} strokeWidth={2.3} />
                </span>
              </a>

              <WhatsAppButton
                isGeneral
                label={t.btnPickup}
                size="md"
                variant="glass"
                className="w-full sm:w-auto"
              />
            </div>

            {/* Trust Micro-Badges */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/80 font-medium">
              {t.trustBadges.map((b) => {
                const Icon = b.icon
                if (b.href) {
                  return (
                    <a
                      key={b.text}
                      href={b.href}
                      className="inline-flex items-center gap-2 text-[#E5C170] hover:text-white underline underline-offset-4 decoration-[#E5C170]/50 transition-colors"
                    >
                      <Icon size={15} className="text-[#E5C170] shrink-0" />
                      <span>{b.text}</span>
                    </a>
                  )
                }
                return (
                  <div key={b.text} className="inline-flex items-center gap-2">
                    <Icon size={15} className="text-[#E5C170] shrink-0" />
                    <span>{b.text}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bottom Interactive 4-Tab Frosted Bar */}
          <div className="relative z-10 px-4 pb-4 sm:px-8 md:px-14 md:pb-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
              {t.slides.map((slide, idx) => {
                const isSelected = idx === active
                return (
                  <button
                    key={slide.tab}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`text-start px-3 py-2.5 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl backdrop-blur-md transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? 'bg-white/18 border-[#E5C170]/70 text-white shadow-lg'
                        : 'bg-white/8 hover:bg-white/14 border-white/12 text-white/75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[0.7rem] font-bold tracking-widest ${
                          isSelected ? 'text-[#E5C170]' : 'text-white/50'
                        }`}
                      >
                        {slide.tag}
                      </span>
                      <span
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isSelected ? 'w-7 bg-[#E5C170]' : 'w-2 bg-white/30'
                        }`}
                      />
                    </div>
                    <div className="text-xs sm:text-sm font-semibold truncate">
                      {slide.tab}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
