import { Shirt, Briefcase, Sparkles, BedDouble, Footprints, Scissors } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Specialized Care',
    title: 'Garment care for every fabric',
    lead: 'From fragrance-free sacred Ihram sets to crisp formal thobes and household linens, every item gets tailored treatment.',
    btn: 'Order Now',
    items: [
      {
        icon: Shirt,
        title: 'Casual Attire',
        desc: 'Everyday shirts, trousers, and breathable leisurewear washed and neatly folded.',
        ready: 'Standard turnaround',
      },
      {
        icon: Briefcase,
        title: 'Formal & Executive',
        desc: 'Business suits, crisp thobes, and occasion wear with sharp steam pressing.',
        ready: 'Urgent available',
      },
      {
        icon: Sparkles,
        title: 'Sacred Ihram Set',
        desc: 'Dedicated separate wash with 100% fragrance-free detergent for your sacred wear.',
        ready: 'Fragrance-free care',
      },
      {
        icon: BedDouble,
        title: 'Bulky & Household',
        desc: 'Heavy coats, blankets, comforters, and home linens hygienically sanitized.',
        ready: 'Ready next day',
      },
      {
        icon: Footprints,
        title: 'Footwear Refresh',
        desc: 'Deep cleaning and deodorizing for walking sneakers, sandals, and dress shoes.',
        ready: 'Ready same day',
      },
      {
        icon: Scissors,
        title: 'Stitching & Repair',
        desc: 'Quick button fixes, hemming, and careful garment adjustments.',
        ready: 'Ready same day',
      },
    ],
  },
  ar: {
    eyebrow: 'عناية متخصصة',
    title: 'عناية احترافية بكل قطعة ملابس',
    lead: 'من الإحرام الخالي من العطور إلى الثياب الرسمية والمفارش، كل قطعة تحظى بمعاملة مخصصة.',
    btn: 'اطلب الآن',
    items: [
      {
        icon: Shirt,
        title: 'الملابس اليومية',
        desc: 'القمصان والبنطلونات والملابس الكاجوال مغسولة ومطوية بعناية.',
        ready: 'الوقت القياسي',
      },
      {
        icon: Briefcase,
        title: 'الملابس الرسمية والثياب',
        desc: 'البدلات الرسمية والثياب مع كي احترافي بالبخار.',
        ready: 'يتوفر المستعجل',
      },
      {
        icon: Sparkles,
        title: 'طقم الإحرام الشريف',
        desc: 'غسيل منفصل بمنظفات خالية تماماً من العطور لملابس الإحرام.',
        ready: 'عناية بلا عطور',
      },
      {
        icon: BedDouble,
        title: 'المفارش والقطع الكبيرة',
        desc: 'المعاطف الثقيلة والألحفة ومفارش الأسرة مع تعقيم صحي شامل.',
        ready: 'جاهز في اليوم التالي',
      },
      {
        icon: Footprints,
        title: 'تنظيف الأحذية',
        desc: 'تنظيف عميق وإزالة الروائح للأحذية الرياضية والرسمية.',
        ready: 'جاهز في نفس اليوم',
      },
      {
        icon: Scissors,
        title: 'الخياطة والتعديل',
        desc: 'إصلاحات سريعة وتقصير وتعديل الملابس بعناية.',
        ready: 'جاهز في نفس اليوم',
      },
    ],
  },
}

export default function GarmentCare() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="rates" className="bg-white">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">{t.eyebrow}</span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.items.map(({ icon: Icon, title, desc, ready }) => (
            <div
              key={title}
              className="modern-card rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5EC] text-[#114232] flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F0F4F1] text-[#114232]">
                    {ready}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-[#0D1F17] mb-2">{title}</h3>
                <p className="text-[#4A5D54] text-sm leading-relaxed mb-6">{desc}</p>
              </div>

              <WhatsAppButton
                serviceType={title}
                label={t.btn}
                size="sm"
                variant="tint"
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
