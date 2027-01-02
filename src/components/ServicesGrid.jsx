import { useEffect, useRef } from 'react'
import { Zap, Clock, Timer, Truck, Expand, Play } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'
import { useLightbox } from '../context/LightboxContext'
import imgDryClean from '../assets/afrin-dry-cleaning.webp'
import imgIroning from '../assets/afrin-pressing-wash.webp'
import imgIhram from '../assets/ihram-care.webp'
import imgStain from '../assets/afrin-laundry-lobby.webp'
import imgDelivery from '../assets/afrin-laundry-team.webp'

const PROMO_VIDEO_SRC = '/video/afrin-laundry-promo.mp4'
const PROMO_POSTER_SRC = '/video/afrin-laundry-poster.webp'

function AutoPlayCardVideo({ title }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={videoRef}
      src={PROMO_VIDEO_SRC}
      poster={PROMO_POSTER_SRC}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`${title} — Afrin Laundry Makkah`}
      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
    />
  )
}

const COPY = {
  en: {
    eyebrow: 'Our Services',
    title: 'Discover Our Complete Range of Laundry Solutions',
    sub: 'From delicate thobes and fragrance-free Ihram care to crisp steam pressing and express hotel delivery.',
    bookNow: 'Book Now',
    viewAll: 'Schedule Any Service on WhatsApp',
    turnaroundTitle: 'Need Express Turnaround?',
    turnaroundTiers: [
      { icon: Zap, time: '60-Min', label: 'Super Express', desc: 'Urgent priority care' },
      { icon: Timer, time: '5-Hour', label: 'Rapid Wash', desc: 'Fast hotel return' },
      { icon: Clock, time: '12-Hour', label: 'Same-Day Care', desc: 'Morning to evening' },
      { icon: Truck, time: '24-Hour', label: 'Standard Fresh', desc: 'Free pickup & drop' },
    ],
    services: [
      {
        title: 'Dry Cleaning',
        badge: 'Delicate Fabrics',
        desc: 'Expert eco-friendly dry cleaning for suits, thobes, abayas, and formal garments, preserving color and structure.',
        img: imgDryClean,
      },
      {
        title: 'Ironing & Pressing',
        badge: 'Crisp Finish',
        desc: 'Professional steam ironing and pressing that delivers sharp creases and a spotless, hanger-ready finish.',
        img: imgIroning,
      },
      {
        title: 'Wash & Fold',
        badge: 'Everyday Fresh',
        desc: 'Separate hygienic wash cycles, gentle drying, and neat boutique folding so everyday clothes return ready to wear.',
        isVideo: true,
        videoSrc: PROMO_VIDEO_SRC,
        poster: PROMO_POSTER_SRC,
      },
      {
        title: 'Pure Ihram Care',
        badge: '100% Fragrance-Free',
        desc: 'Dedicated, respectful individual washing for sacred Ihram sets using pure, perfume-free hypoallergenic detergents.',
        img: imgIhram,
      },
      {
        title: 'Stain Removal',
        badge: 'Targeted Treatment',
        desc: 'Specialized pre-treatment for stubborn coffee, oil, and travel stains while safeguarding delicate fibers.',
        img: imgStain,
      },
      {
        title: 'Pickup & Delivery Service',
        badge: 'Free • 24/7',
        desc: '15-minute doorstep pickup and scheduled drop-off across all Makkah hotels, Clock Tower, and residential districts.',
        img: imgDelivery,
      },
    ],
  },
  ar: {
    eyebrow: 'خدماتنا',
    title: 'اكتشف مجموعتنا الكاملة من حلول الغسيل الفاخرة',
    sub: 'من الثياب والعباءات والعناية النقية بالإحرام إلى الكي بالبخار والتوصيل السريع للفنادق.',
    bookNow: 'احجز الآن',
    viewAll: 'احجز أي خدمة عبر واتساب',
    turnaroundTitle: 'تحتاج تسليماً سريعاً؟',
    turnaroundTiers: [
      { icon: Zap, time: '60 دقيقة', label: 'سوبر إكسبريس', desc: 'أولوية قصوى وعاجلة' },
      { icon: Timer, time: '5 ساعات', label: 'غسيل سريع', desc: 'توصيل سريع للفندق' },
      { icon: Clock, time: '12 ساعة', label: 'نفس اليوم', desc: 'استلام وتسليم يومي' },
      { icon: Truck, time: '24 ساعة', label: 'قياسي منعش', desc: 'استلام وتوصيل مجاني' },
    ],
    services: [
      {
        title: 'التنظيف الجاف',
        badge: 'أقمشة حساسة',
        desc: 'تنظيف جاف احترافي للبدلات والثياب والعباءات والملابس الرسمية للحفاظ على اللون وجودة النسيج.',
        img: imgDryClean,
      },
      {
        title: 'الكي والضغط بالبخار',
        badge: 'لمسة أنيقة',
        desc: 'كي احترافي بالبخار يمنح ملابسك مظهراً مشدوداً وأنيقاً وجاهزاً للارتداء فوراً.',
        img: imgIroning,
      },
      {
        title: 'الغسيل والطي',
        badge: 'نظافة يومية',
        desc: 'دورات غسيل منفصلة وصحية وتجفيف لطيف وطي أنيق للملابس اليومية.',
        isVideo: true,
        videoSrc: PROMO_VIDEO_SRC,
        poster: PROMO_POSTER_SRC,
      },
      {
        title: 'العناية النقية بالإحرام',
        badge: 'خالي من العطور 100%',
        desc: 'غسيل فردي مخصص لملابس الإحرام الشريف باستخدام منظفات لطيفة وخالية تماماً من العطور.',
        img: imgIhram,
      },
      {
        title: 'إزالة البقع الصعبة',
        badge: 'معالجة دقيقة',
        desc: 'معالجة متخصصة لبقع القهوة والزيوت والسفر مع الحفاظ الكامل على سلامة الأنسجة.',
        img: imgStain,
      },
      {
        title: 'خدمة الاستلام والتوصيل',
        badge: 'مجاني • 24/7',
        desc: 'استلام سريع خلال 15 دقيقة وتوصيل منتظم لجميع فنادق مكة وبرج الساعة والأحياء السكنية.',
        img: imgDelivery,
      },
    ],
  },
}

export default function ServicesGrid() {
  const { lang } = useLang()
  const { openLightbox } = useLightbox()
  const t = COPY[lang] || COPY.en

  return (
    <section id="services" className="py-14 md:py-20 bg-[#F2EFE7]/75 border-y border-[#0B3B2E]/6">
      <div className="page-wrap">
        {/* Heading */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="eyebrow-pill mb-4">{t.eyebrow}</div>
            <h2
              className="font-display font-bold text-[#0B3B2E] leading-[1.12] m-0"
              style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3rem)' }}
            >
              {t.title}
            </h2>
          </div>
          <p className="text-[#4E635A] text-sm sm:text-base max-w-md m-0">
            {t.sub}
          </p>
        </Reveal>

        {/* 3x2 Service Photo/Video Cards */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10" stagger={0.07}>
          {t.services.map((srv) => (
            <StaggerItem
              key={srv.title}
              className="group luxury-card rounded-[26px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Clickable Media Header (Image or Autoplay Video) */}
                <button
                  type="button"
                  onClick={() =>
                    openLightbox(
                      srv.isVideo
                        ? {
                            type: 'video',
                            src: srv.videoSrc,
                            poster: srv.poster,
                            title: `${srv.title} — Afrin Laundry Makkah`,
                          }
                        : {
                            type: 'image',
                            src: srv.img,
                            alt: `${srv.title} — Afrin Laundry Makkah`,
                            title: srv.title,
                          }
                    )
                  }
                  aria-label={`Preview ${srv.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B3B2E] block border-0 p-0 text-start cursor-zoom-in"
                >
                  {srv.isVideo ? (
                    <AutoPlayCardVideo title={srv.title} />
                  ) : (
                    <img
                      src={srv.img}
                      alt={`${srv.title} — Afrin Laundry Makkah`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(7, 36, 28, 0.12) 0%, rgba(7, 36, 28, 0.62) 100%)',
                    }}
                  />

                  {/* Top Row: Badge + Preview/Arrow Icon */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-3 py-1 rounded-full text-[0.7rem] font-bold tracking-wide uppercase bg-white/90 text-[#0B3B2E] backdrop-blur-sm">
                      {srv.badge}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#0B3B2E]/85 text-[#E5C170] backdrop-blur-sm flex items-center justify-center border border-[#E5C170]/30 transition-transform duration-200 group-hover:scale-110">
                      {srv.isVideo ? (
                        <Play size={14} className="fill-current ms-0.5" />
                      ) : (
                        <Expand size={14} />
                      )}
                    </span>
                  </div>
                </button>

                {/* Body */}
                <div className="p-6 pb-4">
                  <h3 className="font-display font-bold text-2xl text-[#0B3B2E] mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-[#4E635A] text-sm leading-relaxed m-0">
                    {srv.desc}
                  </p>
                </div>
              </div>

              {/* Footer Action */}
              <div className="px-6 pb-6 pt-2">
                <WhatsAppButton
                  serviceType={srv.title}
                  label={t.bookNow}
                  size="sm"
                  variant="emerald"
                  className="w-full"
                />
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Express Turnaround Strip */}
        <Reveal className="bg-white rounded-[26px] p-6 sm:p-8 border border-[#0B3B2E]/10 shadow-lg shadow-[#0B3B2E]/5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="shrink-0">
              <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#C89D46] mb-1">
                24/7 Express Speed
              </div>
              <h3 className="font-display font-bold text-2xl text-[#0B3B2E] m-0">
                {t.turnaroundTitle}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
              {t.turnaroundTiers.map((tier) => {
                const Icon = tier.icon
                return (
                  <div
                    key={tier.time}
                    className="rounded-2xl bg-[#FAF9F5] border border-[#0B3B2E]/8 px-4 py-3.5 text-center"
                  >
                    <Icon size={17} className="text-[#C89D46] mx-auto mb-1.5" />
                    <div className="font-display font-bold text-xl text-[#0B3B2E] leading-tight">
                      {tier.time}
                    </div>
                    <div className="text-xs font-bold text-[#0E1B16] mt-0.5">
                      {tier.label}
                    </div>
                    <div className="text-[0.72rem] text-[#4E635A] mt-0.5">
                      {tier.desc}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Centered CTA */}
        <div className="text-center mt-9">
          <WhatsAppButton
            isGeneral
            label={t.viewAll}
            size="lg"
            variant="gold"
          />
        </div>
      </div>
    </section>
  )
}
