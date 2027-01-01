import { ShieldCheck, Zap } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'
import imgStep1 from '../assets/24_7_service.png'
import imgStep2 from '../assets/delivery_pickup.png'
import imgStep3 from '../assets/service_zone.png'

const COPY = {
  en: {
    eyebrow: '3 Simple Steps',
    title: 'How we handle your laundry',
    lead: 'A seamless hotel-to-hotel laundry process in Makkah. Zero apps, zero accounts — just message and relax.',
    steps: [
      {
        num: '01',
        title: 'Request via WhatsApp',
        desc: "Share your hotel name and room number on WhatsApp. We confirm your pickup slot in under 2 minutes.",
        badge: 'Real-time support',
        img: imgStep1,
      },
      {
        num: '02',
        title: 'Professional Pickup',
        desc: 'Our uniformed courier arrives at your hotel within 15 minutes to collect and tag your laundry safely.',
        badge: 'Fast collection',
        img: imgStep2,
      },
      {
        num: '03',
        title: 'Express Delivery',
        desc: 'Your clothes return fresh, crisp, and neatly folded right to your hotel. Pay conveniently upon delivery.',
        badge: 'On-time arrival',
        img: imgStep3,
      },
    ],
    guaranteeTitle: 'Our 100% Quality Guarantee',
    guaranteeDesc:
      "Your peace of mind is our priority. If you aren't completely delighted with the results, we'll re-wash for free or offer a full refund.",
    guaranteeBtn: 'Get Started — Free First Collection',
  },
  ar: {
    eyebrow: '3 خطوات بسيطة',
    title: 'كيف نعتني بغسيلك',
    lead: 'عملية غسيل سلسة في مكة المكرمة. بدون تطبيقات أو حسابات — فقط أرسل رسالة واتساب.',
    steps: [
      {
        num: '01',
        title: 'اطلب عبر واتساب',
        desc: 'أرسل اسم الفندق ورقم الغرفة على واتساب وسنؤكد موعد الاستلام خلال أقل من دقيقتين.',
        badge: 'دعم فوري',
        img: imgStep1,
      },
      {
        num: '02',
        title: 'استلام احترافي',
        desc: 'يصل مندوبنا إلى فندقك خلال 15 دقيقة لاستلام ملابسك وترقيمها بأمان.',
        badge: 'استلام سريع',
        img: imgStep2,
      },
      {
        num: '03',
        title: 'توصيل سريع',
        desc: 'تعود ملابسك نظيفة ومنعشة ومطوية بعناية إلى فندقك. ادفع بكل سهولة عند الاستلام.',
        badge: 'وصول في الموعد',
        img: imgStep3,
      },
    ],
    guaranteeTitle: 'ضمان الجودة بنسبة 100%',
    guaranteeDesc:
      'راحتك هي أولويتنا. إذا لم تكن راضياً تماماً عن النتائج، سنعيد الغسيل مجاناً أو نعيد لك المبلغ بالكامل.',
    guaranteeBtn: 'ابدأ الآن — أول استلام مجاني',
  },
}

export default function HowItWorks() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="how" className="bg-[#F8FAF8]">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">{t.eyebrow}</span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        {/* 3-Column Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {t.steps.map((step) => (
            <div
              key={step.num}
              className="modern-card rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display font-bold text-2xl text-[#16A34A]">
                    {step.num}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-[#E8F5EC] text-[#114232] text-xs font-bold px-3 py-1 rounded-full">
                    <Zap size={12} />
                    {step.badge}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-[#0D1F17] mb-2">{step.title}</h3>
                <p className="text-[#4A5D54] text-sm leading-relaxed mb-5">
                  {step.desc}
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#F0F4F1] border border-[#0B241A]/6">
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Quality Guarantee Banner */}
        <div className="obsidian-surface text-white rounded-3xl p-8 sm:p-11 text-center border border-white/10 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-[#C8A24A]/20 border border-[#C8A24A]/40 text-[#E8CE88] flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
            {t.guaranteeTitle}
          </h3>
          <p className="text-white/80 max-w-xl mx-auto mb-7 text-sm sm:text-base leading-relaxed">
            {t.guaranteeDesc}
          </p>
          <WhatsAppButton
            isGeneral
            label={t.guaranteeBtn}
            size="lg"
            variant="primary"
          />
        </div>
      </div>
    </section>
  )
}
