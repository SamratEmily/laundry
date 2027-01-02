import { ShieldCheck } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { Reveal } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'
import signageImg from '../assets/afrin-laundry-signage.webp'

const COPY = {
  en: {
    badge: 'Why Us?',
    title: "What You'll Get",
    highlight: 'Trusted Garment Care',
    sub: 'We are transparent like that. No gimmicks — just pristine garments, separate washes, and punctual hotel delivery.',
    cta: 'Schedule a Call',
  },
  ar: {
    badge: 'لماذا نحن؟',
    title: 'ما الذي ستحصل عليه',
    highlight: 'عناية موثوقة بالملابس',
    sub: 'نؤمن بالشفافية التامة بلا تعقيد — فقط ملابس ناصعة، غسيل منفصل، وتوصيل دقيق في الموعد.',
    cta: 'احجز مكالمة الآن',
  },
}

export default function WhyUsBanner() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section className="py-12 md:py-16">
      <div className="page-wrap">
        <div className="relative rounded-[32px] overflow-hidden min-h-[420px] md:min-h-[480px] flex items-end bg-[#072A20] shadow-2xl shadow-[#0B3B2E]/20">
          <img
            src={signageImg}
            alt="Afrin Laundry Makkah 24/7 illuminated storefront on Ibrahim Al Khalil Road"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(7, 36, 28, 0.78) 0%, rgba(11, 59, 46, 0.35) 48%, rgba(7, 36, 28, 0.08) 100%)',
            }}
          />

          {/* Bottom-Left Frosted Luxury Card */}
          <Reveal className="relative z-10 p-5 sm:p-8 md:p-11 w-full max-w-xl">
            <div className="bg-white/92 backdrop-blur-xl rounded-[26px] p-6 sm:p-8 shadow-2xl border border-white/60">
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="eyebrow-pill">{t.badge}</span>
                <span className="w-10 h-10 rounded-full bg-[#C89D46] text-[#07241C] flex items-center justify-center shadow-sm">
                  <ShieldCheck size={18} />
                </span>
              </div>

              <h2
                className="font-display font-bold text-[#0B3B2E] leading-tight mb-3"
                style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)' }}
              >
                {t.title}
              </h2>

              <div className="inline-block px-4 py-1.5 rounded-full bg-[#C89D46] text-[#07241C] font-bold text-sm mb-4">
                {t.highlight}
              </div>

              <p className="text-[#4E635A] text-sm sm:text-base leading-relaxed mb-6">
                {t.sub}
              </p>

              <WhatsAppButton
                isGeneral
                label={t.cta}
                size="md"
                variant="emerald"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
