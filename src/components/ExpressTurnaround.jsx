import { Zap, Rocket, Sparkles } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Express Turnaround',
    title: 'In a hurry? Our quickest turnaround',
    lead: 'Fast cleaning and same-day delivery, designed to keep you fresh without disrupting your pilgrimage schedule.',
    btn: 'Book Now',
    cards: [
      {
        icon: Zap,
        tag: 'Fastest',
        big: '60-Min',
        title: 'Super Express',
        desc: 'Immediate priority washing, drying & pressing for urgent needs.',
        pkg: '60-Min Super Express',
        featured: true,
      },
      {
        icon: Sparkles,
        tag: 'Popular',
        big: '12-Hour',
        title: 'Same-Day Care',
        desc: 'Fast, thorough cleaning returned fresh the very same day.',
        pkg: '12-Hour Same-day Care',
        featured: false,
      },
      {
        icon: Rocket,
        tag: 'Standard',
        big: '24-Hour',
        title: 'Next-Day Delivery',
        desc: 'Reliable, convenient full garment care with free hotel delivery.',
        pkg: '24-Hour Next-day Delivery',
        featured: false,
      },
    ],
  },
  ar: {
    eyebrow: 'تسليم سريع',
    title: 'في عجلة من أمرك؟ أسرع خدمة لدينا',
    lead: 'تنظيف سريع وتوصيل في نفس اليوم ليبقيك منتعشاً دون تعطيل جدول عبادتك.',
    btn: 'احجز الآن',
    cards: [
      {
        icon: Zap,
        tag: 'الأسرع',
        big: '60 دقيقة',
        title: 'سوبر إكسبريس',
        desc: 'غسيل وتجفيف وكي فوري بأولوية قصوى للحالات العاجلة.',
        pkg: '60-Min Super Express',
        featured: true,
      },
      {
        icon: Sparkles,
        tag: 'الأكثر طلباً',
        big: '12 ساعة',
        title: 'عناية نفس اليوم',
        desc: 'تنظيف سريع ودقيق يُعاد إليك منعشاً في نفس اليوم.',
        pkg: '12-Hour Same-day Care',
        featured: false,
      },
      {
        icon: Rocket,
        tag: 'قياسي',
        big: '24 ساعة',
        title: 'توصيل اليوم التالي',
        desc: 'عناية شاملة وموثوقة مع توصيل مجاني إلى الفندق.',
        pkg: '24-Hour Next-day Delivery',
        featured: false,
      },
    ],
  },
}

export default function ExpressTurnaround() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="express" className="bg-[#F8FAF8]">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">{t.eyebrow}</span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.cards.map(({ icon: Icon, tag, big, title, desc, pkg, featured }) => (
            <div
              key={big}
              className={`modern-card rounded-3xl p-7 flex flex-col justify-between ${
                featured ? 'ring-2 ring-[#16A34A]/35 bg-gradient-to-b from-[#F2FBF5] to-white' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5EC] text-[#114232] flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      featured
                        ? 'bg-[#16A34A] text-white'
                        : 'bg-[#F0F4F1] text-[#114232]'
                    }`}
                  >
                    {tag}
                  </span>
                </div>

                <div className="font-display font-bold text-3xl text-[#0B241A] mb-1">
                  {big}
                </div>
                <h3 className="font-bold text-lg text-[#0D1F17] mb-2">{title}</h3>
                <p className="text-[#4A5D54] text-sm leading-relaxed mb-6">{desc}</p>
              </div>

              <WhatsAppButton
                packageName={pkg}
                label={t.btn}
                size="md"
                variant={featured ? 'primary' : 'tint'}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
