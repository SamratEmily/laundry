import { ArrowUpRight, Star, Expand } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'
import { useLightbox } from '../context/LightboxContext'
import lobbyImg from '../assets/afrin-laundry-lobby.webp'

const COPY = {
  en: {
    promiseEyebrow: 'Our Promise to You',
    promiseTitle: 'Our Customers Deserve Nothing But the Best',
    stat1Val: '12,000+',
    stat1Desc: 'Laundry orders handled with care and delivered fresh across the heart of Makkah',
    stat2Val: '5,200+',
    stat2Desc: 'Happy customers served — from local families and Umrah pilgrims to hotels',
    promiseCta: 'Schedule A Pickup',
    ratingText: '4.9 / 5.0 Pilgrim Rating',
    trustEyebrow: 'What Our Customers Say',
    trustTitle: 'Trusted by Makkah, Proven by Results',
    trustDesc:
      'We proudly serve families, Hajj & Umrah pilgrims, and luxury hotels across Makkah — delivering spotless, fresh garments with speed, precision, and care that turns a daily chore into an effortless experience.',
    trustCta: 'Learn More',
  },
  ar: {
    promiseEyebrow: 'وعدنا لك',
    promiseTitle: 'عملاؤنا يستحقون الأفضل دائماً',
    stat1Val: '+12,000',
    stat1Desc: 'طلب غسيل تم التعامل معه بعناية وتوصيله نظيفاً في قلب مكة المكرمة',
    stat2Val: '+5,200',
    stat2Desc: 'عميل سعيد من العائلات والمعتمرين والحجاج وفنادق مكة الفاخرة',
    promiseCta: 'احجز استلاماً',
    ratingText: 'تقييم 4.9 / 5.0 من الحجاج',
    trustEyebrow: 'ثقة عملائنا',
    trustTitle: 'موثوقون في مكة ومُثبتون بالنتائج',
    trustDesc:
      'نفخر بخدمة العائلات وحجاج ومعتمرين بيت الله الحرام والفنادق في مكة — نقدم ملابس ناصعة ومنعشة بسرعة ودقة وعناية تجعل الغسيل تجربة مريحة بلا أي عناء.',
    trustCta: 'اكتشف المزيد',
  },
}

export default function PromiseBento() {
  const { lang } = useLang()
  const { openLightbox } = useLightbox()
  const t = COPY[lang] || COPY.en

  return (
    <section className="py-14 md:py-20">
      <div className="page-wrap">
        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" stagger={0.1}>
          {/* Left: Warm Gold Promise & Stats Card */}
          <StaggerItem className="lg:col-span-5 gold-gradient text-[#07241C] rounded-[28px] p-7 sm:p-9 flex flex-col justify-between shadow-xl shadow-[#C89D46]/20">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#07241C]/12 text-[#07241C] text-[0.7rem] font-extrabold tracking-[0.14em] uppercase mb-5">
                {t.promiseEyebrow}
              </span>

              <h2
                className="font-display font-bold text-[#07241C] leading-[1.12] mb-7"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              >
                {t.promiseTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="rounded-2xl bg-white/35 backdrop-blur-xs p-4 border border-white/40">
                  <div className="font-display font-bold text-3xl sm:text-4xl text-[#07241C] leading-none mb-2">
                    {t.stat1Val}
                  </div>
                  <p className="text-[#07241C]/85 text-xs leading-relaxed m-0 font-medium">
                    {t.stat1Desc}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/35 backdrop-blur-xs p-4 border border-white/40">
                  <div className="font-display font-bold text-3xl sm:text-4xl text-[#07241C] leading-none mb-2">
                    {t.stat2Val}
                  </div>
                  <p className="text-[#07241C]/85 text-xs leading-relaxed m-0 font-medium">
                    {t.stat2Desc}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <WhatsAppButton
                isGeneral
                label={t.promiseCta}
                size="md"
                variant="emerald"
              />
            </div>
          </StaggerItem>

          {/* Center: Vertical Lifestyle Image Card */}
          <StaggerItem className="lg:col-span-3 relative rounded-[28px] overflow-hidden min-h-[340px] lg:min-h-full bg-[#0B3B2E] shadow-lg">
            <button
              type="button"
              onClick={() =>
                openLightbox({
                  type: 'image',
                  src: lobbyImg,
                  alt: 'Afrin Laundry Makkah hotel lobby concierge laundry pickup service',
                  title: t.ratingText,
                })
              }
              aria-label="Preview Afrin Laundry Hotel Lobby photo"
              className="group relative w-full h-full min-h-[340px] block border-0 p-0 bg-transparent cursor-zoom-in text-start"
            >
              <img
                src={lobbyImg}
                alt="Afrin Laundry Makkah hotel lobby concierge laundry pickup service"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(7, 36, 28, 0.05) 35%, rgba(7, 36, 28, 0.78) 100%)',
                }}
              />
              <span className="absolute top-4 end-4 w-9 h-9 rounded-full bg-[#0B3B2E]/85 text-[#E5C170] backdrop-blur-sm flex items-center justify-center border border-[#E5C170]/30 transition-transform duration-200 group-hover:scale-110">
                <Expand size={14} />
              </span>
              <div className="absolute bottom-5 inset-x-5 pointer-events-none">
                <div className="inline-flex items-center gap-2 bg-white/92 backdrop-blur-md text-[#0B3B2E] px-3.5 py-2 rounded-full text-xs font-bold shadow-md">
                  <Star size={14} className="fill-[#C89D46] text-[#C89D46]" />
                  <span>{t.ratingText}</span>
                </div>
              </div>
            </button>
          </StaggerItem>

          {/* Right: Deep Emerald Trust Card */}
          <StaggerItem className="lg:col-span-4 emerald-gradient text-white rounded-[28px] p-7 sm:p-9 flex flex-col justify-between shadow-xl shadow-[#0B3B2E]/20 ring-1 ring-[#C89D46]/25">
            <div>
              <div className="eyebrow-pill-dark mb-5">{t.trustEyebrow}</div>
              <h3
                className="font-display font-bold text-white leading-[1.15] mb-5"
                style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)' }}
              >
                {t.trustTitle}
              </h3>
              <p className="text-white/80 text-sm sm:text-[0.95rem] leading-relaxed mb-8">
                {t.trustDesc}
              </p>
            </div>

            <div>
              <a
                href="#reviews"
                className="group inline-flex items-center justify-between gap-3 bg-white hover:bg-[#FBF5E6] text-[#0B3B2E] font-semibold text-sm py-2.5 ps-5 pe-2.5 rounded-full transition no-underline"
              >
                <span>{t.trustCta}</span>
                <span className="w-8 h-8 rounded-full bg-[#0B3B2E] text-[#E5C170] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={15} />
                </span>
              </a>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  )
}
