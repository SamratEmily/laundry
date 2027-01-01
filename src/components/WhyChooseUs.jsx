import { Sparkles, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Why Choose Us',
    title: 'Premium Laundry Services Tailored to Your Lifestyle',
    sub: 'Every detail is engineered around hygiene, speed, and luxury hospitality care in Makkah.',
    cards: [
      {
        icon: Sparkles,
        title: 'Your Laundry, Done Right',
        points: [
          'Individual wash cycle for every customer',
          'Tailored cleaning based on fabric type',
          'Sanitized and hygienic handling throughout',
          'Precision ironing, neat folding, or hanger-ready finishing',
        ],
      },
      {
        icon: Clock,
        title: 'Fast & Flexible Turnaround',
        points: [
          'Same-day wash and return available',
          '5-hour rapid wash & express delivery',
          '1-hour urgent service in central hotel zones',
          'Available 24/7 all across Makkah',
        ],
      },
      {
        icon: ShieldCheck,
        title: 'Quality You Can Count On',
        points: [
          'Guaranteed on-time hotel pickup and delivery',
          'Experienced, polite, multi-language team',
          'Fragrance-free extra care for sacred Ihram garments',
          'Proudly serving pilgrims, families, and hotels',
        ],
      },
    ],
  },
  ar: {
    eyebrow: 'لماذا تختارنا',
    title: 'خدمات غسيل فاخرة مصممة لتناسب أسلوب حياتك',
    sub: 'كل تفصيل مصمم حول النظافة الفائقة والسرعة ومعايير الضيافة الراقية في مكة.',
    cards: [
      {
        icon: Sparkles,
        title: 'غسيلك بأعلى معايير الدقة',
        points: [
          'دورة غسيل منفصلة تماماً لكل عميل',
          'تنظيف مخصص حسب نوع القماش وحساسيته',
          'تعقيم وعناية صحية في جميع المراحل',
          'كي دقيق، طي أنيق، أو تعليق جاهز للارتداء',
        ],
      },
      {
        icon: Clock,
        title: 'سرعة ومرونة في التسليم',
        points: [
          'غسيل وتسليم في نفس اليوم',
          'خدمة سريعة خلال 5 ساعات مع التوصيل',
          'خدمة طوارئ خلال ساعة في المناطق المركزية',
          'متاحون 24/7 في جميع أنحاء مكة المكرمة',
        ],
      },
      {
        icon: ShieldCheck,
        title: 'جودة يمكنك الاعتماد عليها',
        points: [
          'التزام تام بمواعيد الاستلام والتوصيل للفنادق',
          'فريق خبير ومهذب يتحدث العربية والإنجليزية والأوردو',
          'عناية خاصة وخالية من العطور لملابس الإحرام',
          'نخدم الحجاج والمعتمرين والعائلات والفنادق بكل فخر',
        ],
      },
    ],
  },
}

export default function WhyChooseUs() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section className="py-12 md:py-16">
      <div className="page-wrap">
        {/* Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="eyebrow-pill mb-4">{t.eyebrow}</div>
          <h2
            className="font-display font-bold text-[#0B3B2E] leading-[1.14] mb-3"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.9rem)' }}
          >
            {t.title}
          </h2>
          <p className="text-[#4E635A] text-base m-0">{t.sub}</p>
        </Reveal>

        {/* 3 Feature Cards */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.cards.map((card, idx) => {
            const Icon = card.icon
            const isMiddle = idx === 1
            return (
              <StaggerItem
                key={card.title}
                className={`rounded-[26px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isMiddle
                    ? 'emerald-gradient text-white shadow-xl shadow-[#0B3B2E]/20 ring-1 ring-[#C89D46]/35'
                    : 'luxury-card text-[#0E1B16]'
                }`}
              >
                <div>
                  <div
                    className={`w-13 h-13 rounded-2xl flex items-center justify-center mb-6 ${
                      isMiddle
                        ? 'bg-[#C89D46]/20 text-[#E5C170] ring-1 ring-[#E5C170]/35'
                        : 'bg-[#FBF5E6] text-[#C89D46] ring-1 ring-[#C89D46]/25'
                    }`}
                  >
                    <Icon size={25} strokeWidth={1.9} />
                  </div>

                  <h3
                    className={`font-display font-bold text-2xl mb-5 leading-snug ${
                      isMiddle ? 'text-white' : 'text-[#0B3B2E]'
                    }`}
                  >
                    {card.title}
                  </h3>

                  <ul className="space-y-3.5 list-none p-0 m-0">
                    {card.points.map((pt) => (
                      <li
                        key={pt}
                        className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                          isMiddle ? 'text-white/85' : 'text-[#4E635A]'
                        }`}
                      >
                        <CheckCircle2
                          size={17}
                          className={`shrink-0 mt-0.5 ${
                            isMiddle ? 'text-[#E5C170]' : 'text-[#C89D46]'
                          }`}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}
