import { MessageSquareText, Truck, Droplets, PackageCheck } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Our Workflows',
    title: 'A Smooth Laundry Experience from Pickup to Delivery',
    sub: 'Four effortless steps designed around your prayer times and hotel stay.',
    steps: [
      {
        num: '01',
        icon: MessageSquareText,
        title: 'Request a Pickup',
        desc: 'Contact us through WhatsApp with your hotel name and laundry requirements — we confirm in under 2 minutes.',
      },
      {
        num: '02',
        icon: Truck,
        title: 'Quick Pickup',
        desc: 'Our uniformed rider arrives at your doorstep within 15 minutes and carefully tags your order for separate handling.',
      },
      {
        num: '03',
        icon: Droplets,
        title: 'Expert Garment Treatment',
        desc: 'Every item receives fabric-specific washing, fragrance-free Ihram care, or precision steam pressing.',
      },
      {
        num: '04',
        icon: PackageCheck,
        title: 'Ready-to-Wear Delivery',
        desc: 'Once inspected and freshly packed, your clothes are delivered back to your hotel room or lobby right on schedule.',
      },
    ],
    callout:
      "From separate garment care to express delivery and 24/7 availability, we're built for convenience in Makkah",
    calloutBtn: 'Schedule A Pickup',
  },
  ar: {
    eyebrow: 'آلية العمل',
    title: 'تجربة غسيل سلسة من الاستلام وحتى التسليم',
    sub: 'أربع خطوات مريحة مصممة لتتناسب مع أوقات صلاتك وإقامتك الفندقية.',
    steps: [
      {
        num: '01',
        icon: MessageSquareText,
        title: 'اطلب الاستلام',
        desc: 'راسلنا عبر واتساب باسم فندقك وطلبك وسنؤكد موعد الاستلام خلال أقل من دقيقتين.',
      },
      {
        num: '02',
        icon: Truck,
        title: 'استلام سريع',
        desc: 'يصل مندوبنا إلى باب فندقك خلال 15 دقيقة ويُرقّم طلبك لضمان الغسيل المنفصل تماماً.',
      },
      {
        num: '03',
        icon: Droplets,
        title: 'معالجة احترافية للملابس',
        desc: 'تحصل كل قطعة على العناية المناسبة لنوع قماشها مع منظفات فاخرة أو خالية من العطور للإحرام.',
      },
      {
        num: '04',
        icon: PackageCheck,
        title: 'توصيل جاهز للارتداء',
        desc: 'بعد الفحص والتغليف الأنيق، تعود ملابسك نظيفة ومنعشة إلى باب غرفتك في الموعد المحدد.',
      },
    ],
    callout:
      'من الغسيل المنفصل إلى التوصيل السريع والتوافر على مدار 24/7، صُممنا لراحتك في مكة المكرمة',
    calloutBtn: 'احجز استلاماً',
  },
}

export default function HowItWorks() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="how" className="py-10 md:py-16">
      <div className="page-wrap">
        <div className="emerald-gradient text-white rounded-[32px] p-7 sm:p-11 md:p-14 shadow-2xl shadow-[#0B3B2E]/20 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 -end-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #E5C170 0%, transparent 70%)' }}
          />

          <div className="relative z-10">
            <Reveal className="text-center max-w-2xl mx-auto mb-12">
              <div className="eyebrow-pill-dark mb-4">{t.eyebrow}</div>
              <h2
                className="font-display font-bold text-white leading-[1.12] mb-3"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3rem)' }}
              >
                {t.title}
              </h2>
              <p className="text-white/75 text-sm sm:text-base m-0">{t.sub}</p>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12" stagger={0.08}>
              {t.steps.map((step) => {
                const Icon = step.icon
                return (
                  <StaggerItem
                    key={step.num}
                    className="rounded-[24px] bg-white/[0.06] hover:bg-white/[0.1] border border-white/12 hover:border-[#E5C170]/45 p-6 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#C89D46]/20 border border-[#E5C170]/35 text-[#E5C170] flex items-center justify-center">
                          <Icon size={22} strokeWidth={1.9} />
                        </div>
                        <span className="font-display font-bold text-2xl text-[#E5C170]/60">
                          {step.num}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-xl text-white mb-2.5">
                        {step.title}
                      </h3>
                      <p className="text-white/75 text-sm leading-relaxed m-0">
                        {step.desc}
                      </p>
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerGrid>

            <Reveal delay={0.12} className="rounded-[24px] bg-white/[0.08] border border-[#E5C170]/30 px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row items-center justify-between gap-6">
              <p className="font-display font-semibold text-xl sm:text-2xl text-white text-center lg:text-start leading-snug max-w-2xl m-0">
                {t.callout}
              </p>
              <WhatsAppButton
                isGeneral
                label={t.calloutBtn}
                size="lg"
                variant="gold"
                className="shrink-0"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
