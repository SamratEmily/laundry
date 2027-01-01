import { Zap, Sparkles, Clock, ShieldCheck, MessageSquare, Award, Check, X } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Why Choose Us',
    title: 'Why choose Easy Laundry Makkah?',
    lead: 'Compare our hospitality-grade service with typical local laundries. Faster arrival, clearer communication, and superior fabric care.',
    tableTitle: 'Easy Laundry Makkah vs. Traditional Services',
    colFeature: 'Feature',
    colUs: 'Easy Laundry Makkah',
    colOthers: 'Other Services',
    rows: [
      { feature: 'Pickup time', us: '15 minutes', others: '2–4 hours' },
      { feature: 'Operating hours', us: 'Around the clock (24/7)', others: 'Limited hours' },
      { feature: 'Customer support', us: 'Multi-language (En, Ar, Ur)', others: 'Primarily Arabic' },
      { feature: 'Delivery charge', us: 'Always free', others: 'Often extra' },
      { feature: 'Urgent orders', us: 'Ready in 1 hour', others: '24-hour minimum' },
    ],
    features: [
      {
        icon: Zap,
        title: 'Lightning Fast',
        desc: 'Our team arrives in just 15 minutes. We respect your schedule during your busy Hajj or Umrah journey.',
      },
      {
        icon: Sparkles,
        title: 'Premium Quality',
        desc: 'Expert fabric care with free hotel pickup and delivery, so you never have to leave your stay.',
      },
      {
        icon: Clock,
        title: '24/7 Availability',
        desc: 'At your service day and night. Whether it is 2 PM or 2 AM, our express team is ready to assist.',
      },
      {
        icon: ShieldCheck,
        title: 'Secure & Reliable',
        desc: 'Individual bag handling and careful garment tracking ensure every item returns safely and neatly folded.',
      },
      {
        icon: MessageSquare,
        title: 'Fluent Communication',
        desc: 'Friendly, responsive WhatsApp support in English, Arabic, and Urdu for effortless booking.',
      },
      {
        icon: Award,
        title: 'Trusted Excellence',
        desc: 'Trusted by 12,000+ pilgrims and Makkah residents with a 4.9-star satisfaction rating.',
      },
    ],
  },
  ar: {
    eyebrow: 'لماذا تختارنا',
    title: 'لماذا تختار إيزي لوندري مكة؟',
    lead: 'قارن خدمتنا الفندقية الفاخرة مع المغاسل التقليدية. وصول أسرع وتواصل أوضح وعناية فائقة بالأقمشة.',
    tableTitle: 'إيزي لوندري مكة مقابل الخدمات التقليدية',
    colFeature: 'الميزة',
    colUs: 'إيزي لوندري مكة',
    colOthers: 'الخدمات الأخرى',
    rows: [
      { feature: 'وقت الاستلام', us: '15 دقيقة', others: '2–4 ساعات' },
      { feature: 'ساعات العمل', us: 'على مدار الساعة (24/7)', others: 'ساعات محدودة' },
      { feature: 'دعم العملاء', us: 'متعدد اللغات (عربي، إنجليزي، أوردو)', others: 'لغة واحدة غالباً' },
      { feature: 'رسوم التوصيل', us: 'مجاني دائماً', others: 'رسوم إضافية غالباً' },
      { feature: 'الطلبات المستعجلة', us: 'جاهز خلال ساعة', others: 'حد أدنى 24 ساعة' },
    ],
    features: [
      {
        icon: Zap,
        title: 'سرعة فائقة',
        desc: 'يصل فريقنا خلال 15 دقيقة فقط. نحترم جدولك خاصة خلال رحلة الحج أو العمرة.',
      },
      {
        icon: Sparkles,
        title: 'جودة فاخرة',
        desc: 'عناية احترافية بالأقمشة مع استلام وتوصيل مجاني دون الحاجة لمغادرة فندقك.',
      },
      {
        icon: Clock,
        title: 'متاح 24/7',
        desc: 'في خدمتك ليلاً ونهاراً، سواء في الثانية ظهراً أو الثانية فجراً.',
      },
      {
        icon: ShieldCheck,
        title: 'آمن وموثوق',
        desc: 'تغليف فردي وتتبع دقيق للملابس لضمان عودة كل قطعة بأمان.',
      },
      {
        icon: MessageSquare,
        title: 'تواصل سلس',
        desc: 'دعم سريع وودود باللغات العربية والإنجليزية والأوردو لحجز مريح.',
      },
      {
        icon: Award,
        title: 'تميز موثوق',
        desc: 'موثوق من قبل أكثر من 12,000 حاج ومقيم في مكة بتقييم 4.9 نجوم.',
      },
    ],
  },
}

export default function ComparisonTable() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="why" className="bg-[#F8FAF8]">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">{t.eyebrow}</span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        {/* Obsidian Comparison Table Card */}
        <div className="obsidian-surface text-white rounded-3xl p-6 sm:p-9 mb-10 border border-white/10 shadow-xl overflow-x-auto">
          <h3 className="font-display font-bold text-center text-xl sm:text-2xl text-white mb-7">
            {t.tableTitle}
          </h3>

          <table className="w-full border-collapse min-w-[520px] text-sm sm:text-[0.95rem]">
            <thead>
              <tr className="border-b border-white/12">
                <th className="py-3.5 px-4 text-start font-semibold text-white/65 uppercase text-xs tracking-wider">
                  {t.colFeature}
                </th>
                <th className="py-3.5 px-4 text-center font-bold text-[#E8CE88] uppercase text-xs tracking-wider">
                  {t.colUs}
                </th>
                <th className="py-3.5 px-4 text-center font-semibold text-white/55 uppercase text-xs tracking-wider">
                  {t.colOthers}
                </th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr
                  key={row.feature}
                  className="border-b border-white/8 last:border-b-0 hover:bg-white/[0.03] transition-colors"
                >
                  <td className="py-4 px-4 font-semibold text-white">{row.feature}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#4ADE80]">
                      <Check size={15} strokeWidth={2.8} />
                      {row.us}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#FCA5A5]/90">
                      <X size={15} strokeWidth={2.5} />
                      {row.others}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 6-Card Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="modern-card rounded-3xl p-6">
              <div className="w-11 h-11 rounded-2xl bg-[#E8F5EC] text-[#114232] flex items-center justify-center mb-4">
                <Icon size={20} />
              </div>
              <h3 className="font-bold text-lg text-[#0D1F17] mb-2">{title}</h3>
              <p className="text-[#4A5D54] text-sm leading-relaxed m-0">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
