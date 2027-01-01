import { Sparkles, Clock, Truck, ShieldCheck, Star, ArrowRight } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'
import heroBg from '../assets/hero-banner-2.jpeg'

const COPY = {
  en: {
    pill: 'Afrin Laundry • Premium 24/7 Makkah Care',
    h1Start: 'Fresh, Pristine Laundry',
    h1Accent: 'Delivered to Your Hotel.',
    sub: 'Superior textile care designed for Hajj & Umrah pilgrims and Makkah residents. Free doorstep pickup in 15 minutes — day or night.',
    ctaPrimary: 'Book Free Pickup on WhatsApp',
    ctaSecondary: 'Explore Services',
    trustTitle: 'Trusted by 12,000+ satisfied pilgrims',
    trustQuote:
      '“Exceptional care and speed! Collected from our hotel lobby and returned perfectly folded within hours.”',
    stats: [
      { icon: Clock, value: '24/7', label: 'Always Open' },
      { icon: Truck, value: '15 Min', label: 'Rapid Pickup' },
      { icon: ShieldCheck, value: 'FREE', label: 'Pickup & Delivery' },
    ],
    floatingBadgeTitle: '100% Fragrance-Free',
    floatingBadgeSub: 'Sacred Ihram Specialist',
  },
  ar: {
    pill: 'مغسلة عفرين • خدمة فاخرة في مكة 24/7',
    h1Start: 'ملابس نظيفة ومنعشة',
    h1Accent: 'تصلك حتى باب فندقك.',
    sub: 'عناية فائقة بالأقمشة مصممة لضيوف الرحمن وسكان مكة المكرمة. استلام مجاني خلال 15 دقيقة ليلاً ونهاراً.',
    ctaPrimary: 'احجز الاستلام المجاني عبر واتساب',
    ctaSecondary: 'استعرض الخدمات',
    trustTitle: 'موثوق من أكثر من 12,000 حاج ومعتمر',
    trustQuote:
      '«عناية استثنائية وسرعة مذهلة! تم استلام الملابس من الفندق وإعادتها مطوية ونظيفة خلال ساعات.»',
    stats: [
      { icon: Clock, value: '24/7', label: 'مفتوح دائماً' },
      { icon: Truck, value: '15 دقيقة', label: 'استلام سريع' },
      { icon: ShieldCheck, value: 'مجاني', label: 'الاستلام والتوصيل' },
    ],
    floatingBadgeTitle: 'خالي من العطور 100%',
    floatingBadgeSub: 'عناية متخصصة بالإحرام',
  },
}

export default function Hero() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="top" className="obsidian-surface text-white relative overflow-hidden">
      <div className="page-wrap py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-start">
            <div className="eyebrow-pill-dark mb-6">
              <Sparkles size={14} className="text-[#E5C170]" />
              <span>{t.pill}</span>
            </div>

            <h1
              className="font-display font-bold text-white leading-[1.09] tracking-[-0.02em] mb-5"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.65rem)' }}
            >
              {t.h1Start}{' '}
              <span className="text-[#E5C170] block sm:inline">{t.h1Accent}</span>
            </h1>

            <p className="text-white/78 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {t.sub}
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3.5 mb-8">
              <WhatsAppButton
                isGeneral
                label={t.ctaPrimary}
                size="lg"
                variant="gold"
                className="w-full sm:w-auto"
              />
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white font-semibold text-base transition no-underline"
              >
                <span>{t.ctaSecondary}</span>
                <ArrowRight size={17} />
              </a>
            </div>

            {/* Trust Quote */}
            <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-5 max-w-xl mx-auto lg:mx-0 text-start">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="flex items-center text-[#E5C170]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#E5C170]">
                  {t.trustTitle}
                </span>
              </div>
              <p className="text-white/80 italic text-sm leading-relaxed m-0">
                {t.trustQuote}
              </p>
            </div>
          </div>

          {/* Right Framed Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#E5C170]/25 shadow-2xl bg-[#07241C]">
              <div className="aspect-[4/3] lg:aspect-[4/4.4] w-full overflow-hidden">
                <img
                  src={heroBg}
                  alt="Afrin Laundry Makkah near Masjid Al-Haram"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(7,36,28,0.08) 0%, rgba(7,36,28,0.72) 100%)',
                  }}
                />
              </div>

              <div className="absolute bottom-4 inset-x-4 bg-[#07241C]/88 backdrop-blur-md border border-[#E5C170]/25 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#C89D46]/20 border border-[#E5C170]/40 flex items-center justify-center shrink-0">
                  <ShieldCheck size={22} className="text-[#E5C170]" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm leading-tight">
                    {t.floatingBadgeTitle}
                  </div>
                  <div className="text-white/70 text-xs mt-0.5">
                    {t.floatingBadgeSub}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Metrics Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {t.stats.map(({ icon: Icon, value, label }) => (
            <div
              key={value}
              className="flex items-center gap-4 bg-white/[0.05] border border-white/10 rounded-2xl px-5 py-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#C89D46]/18 border border-[#E5C170]/35 flex items-center justify-center shrink-0">
                <Icon size={20} className="text-[#E5C170]" />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white leading-tight">
                  {value}
                </div>
                <div className="text-white/65 text-xs font-medium mt-0.5">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
