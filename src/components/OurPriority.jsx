import { HeartHandshake, BadgeCheck, Droplets, Award } from 'lucide-react'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Our Priority',
    titleStart: 'We focus on customer comfort,',
    titleHighlight: 'careful fabric treatment,',
    titleEnd: 'and consistent cleaning quality',
    items: [
      {
        icon: HeartHandshake,
        title: 'Dedicated Service',
        desc: 'We prioritize convenience, respectful garment handling, and dependable results to give every guest a smooth laundry experience.',
      },
      {
        icon: BadgeCheck,
        title: 'Honest Pricing',
        desc: 'Transparent rates with zero hidden pickup or delivery fees ensure every order is handled accurately and fairly.',
      },
      {
        icon: Droplets,
        title: 'Clean & Hygienic Care',
        desc: 'Garments are cleaned using separate washing cycles, sanitized equipment, and gentle fabric-safe detergents for maximum hygiene.',
      },
      {
        icon: Award,
        title: 'Experienced Staff',
        desc: 'Our seasoned textile specialists use proper cleaning methods and steam finishing to preserve every delicate piece.',
      },
    ],
  },
  ar: {
    eyebrow: 'أولويتنا',
    titleStart: 'نركز على راحة العميل،',
    titleHighlight: 'العناية الدقيقة بالأقمشة،',
    titleEnd: 'وجودة تنظيف ثابتة دائماً',
    items: [
      {
        icon: HeartHandshake,
        title: 'خدمة متفانية',
        desc: 'نضع راحتك وتعاملنا الدقيق مع ملابسك في المقام الأول لنمنحك تجربة غسيل سلسة وموثوقة.',
      },
      {
        icon: BadgeCheck,
        title: 'أسعار شفافة وصادقة',
        desc: 'أسعار واضحة دون أي رسوم خفية للاستلام أو التوصيل لضمان التعامل العادل مع كل طلب.',
      },
      {
        icon: Droplets,
        title: 'عناية نظيفة وصحية',
        desc: 'تُغسل الملابس بدورات منفصلة ومعدات معقمة ومنظفات آمنة على الأنسجة لأعلى مستويات النظافة.',
      },
      {
        icon: Award,
        title: 'فريق ذو خبرة عالية',
        desc: 'يستخدم خبراؤنا أحدث تقنيات التنظيف والكي بالبخار للحفاظ على جودة وأناقة كل قطعة.',
      },
    ],
  },
}

export default function OurPriority() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section className="py-14 md:py-20 bg-[#F2EFE7]/70 border-y border-[#0B3B2E]/6">
      <div className="page-wrap">
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <div className="eyebrow-pill mb-4">{t.eyebrow}</div>
          <h2
            className="font-display font-bold text-[#0B3B2E] leading-[1.14] m-0"
            style={{ fontSize: 'clamp(1.95rem, 4vw, 3.1rem)' }}
          >
            {t.titleStart}{' '}
            <span className="text-[#C89D46] italic">{t.titleHighlight}</span>{' '}
            {t.titleEnd}
          </h2>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.07}>
          {t.items.map((item) => {
            const Icon = item.icon
            return (
              <StaggerItem
                key={item.title}
                className="luxury-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  {/* Dual-tone circular icon badge */}
                  <div className="relative w-14 h-14 mb-6">
                    <div className="w-14 h-14 rounded-full bg-[#0B3B2E] text-[#E5C170] flex items-center justify-center shadow-md shadow-[#0B3B2E]/15">
                      <Icon size={24} strokeWidth={1.85} />
                    </div>
                    <span className="absolute -bottom-0.5 -end-0.5 w-4 h-4 rounded-full bg-[#C89D46] ring-2 ring-white" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0B3B2E] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[#4E635A] text-sm leading-relaxed m-0">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}
