import { AlertCircle, Zap, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    pill: 'URGENT: Rapid Express Laundry in Makkah',
    title: "In a laundry emergency? We're ready right now.",
    lead: 'Flight in a few hours, unexpected spill, or urgent prayer attire needed? Our rapid-response team delivers in as little as 60 minutes.',
    minis: [
      { icon: Zap, title: '1-Hour Super Express', desc: 'Priority washing & pressing' },
      { icon: Clock, title: '24/7 Priority Support', desc: 'Instant WhatsApp dispatch' },
      { icon: ShieldCheck, title: 'Impeccable Results', desc: 'Zero compromise on quality' },
    ],
    checklistTitle: 'Handling all laundry emergencies:',
    items: [
      'Last-minute travel prep',
      'Ceremonial & event attire',
      'Professional business wear',
      'Advanced stain treatment',
      'Sudden wardrobe mishaps',
      'Immediate meeting readiness',
      'Fabric restoration',
      'Rapid steam pressing',
    ],
    darkTitle: 'Need immediate pickup right now?',
    darkBtn: 'START EMERGENCY PICKUP',
    footnote: '*Priority fees apply for one-hour turnaround.',
  },
  ar: {
    pill: 'عاجل: خدمة غسيل إكسبريس فورية في مكة',
    title: 'لديك حالة غسيل طارئة؟ نحن جاهزون الآن.',
    lead: 'رحلة طيران قريبة أو بقعة مفاجئة أو ملابس مطلوبة فوراً؟ فريقنا السريع يسلمك خلال 60 دقيقة.',
    minis: [
      { icon: Zap, title: 'سوبر إكسبريس ساعة واحدة', desc: 'أولوية قصوى للغسيل والكي' },
      { icon: Clock, title: 'دعم طوارئ 24/7', desc: 'استجابة فورية عبر واتساب' },
      { icon: ShieldCheck, title: 'نتائج مثالية', desc: 'جودة عالية دون أي تنازل' },
    ],
    checklistTitle: 'نتعامل مع جميع حالات الطوارئ:',
    items: [
      'تجهيز السفر في اللحظة الأخيرة',
      'ملابس المناسبات والاحتفالات',
      'الملابس الرسمية والأعمال',
      'معالجة البقع الصعبة فوراً',
      'الحوادث المفاجئة للملابس',
      'جاهزية فورية للاجتماعات',
      'العناية الفورية بالأقمشة',
      'كي بالبخار فائق السرعة',
    ],
    darkTitle: 'هل تحتاج استلاماً فورياً الآن؟',
    darkBtn: 'ابدأ الاستلام الطارئ الآن',
    footnote: '*تُطبق رسوم الأولوية لخدمة الساعة الواحدة.',
  },
}

export default function EmergencySection() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="emergency" className="bg-white border-t border-[#0B241A]/6">
      <div className="section-shell">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] font-bold text-xs px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            <AlertCircle size={14} />
            {t.pill}
          </span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        {/* 3 Mini Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8 max-w-[820px] mx-auto">
          {t.minis.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl p-5 bg-[#FEF6F6] border border-[#FECACA]/70 text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-white text-[#DC2626] flex items-center justify-center mx-auto mb-3 shadow-xs">
                <Icon size={19} />
              </div>
              <h3 className="font-bold text-base text-[#0D1F17] mb-1">{title}</h3>
              <p className="text-[#4A5D54] text-xs m-0">{desc}</p>
            </div>
          ))}
        </div>

        {/* Combined Checklist + Obsidian CTA Card */}
        <div className="max-w-[720px] mx-auto rounded-3xl overflow-hidden border border-[#0B241A]/10 shadow-lg">
          <div className="bg-[#F8FAF8] p-7 sm:p-8">
            <h3 className="font-bold text-base text-[#0D1F17] mb-5 text-center">
              {t.checklistTitle}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
              {t.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-[#0D1F17] font-medium"
                >
                  <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="obsidian-surface text-white p-8 text-center">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-5">
              {t.darkTitle}
            </h3>
            <WhatsAppButton
              serviceType="URGENT 1-Hour Emergency Pickup"
              label={t.darkBtn}
              size="lg"
              variant="red"
              className="w-full sm:w-auto"
            />
            <p className="text-white/60 text-xs mt-3.5 mb-0">{t.footnote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
