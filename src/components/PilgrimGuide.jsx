import { ChevronDown, BookOpen, CheckCircle2 } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Pilgrim Care Tips',
    title: 'Spiritual journey laundry guide',
    lead: 'Practical garment care tips for pilgrims in Makkah so you can focus fully on your worship.',
    items: [
      {
        title: 'Sacred Ihram maintenance',
        intro: 'Ihram garments require pure, gentle cleaning without any fragrance or harsh chemicals.',
        bullets: [
          'Always wash Ihram separately from colored clothes to preserve pure whiteness.',
          'We use 100% fragrance-free, hypoallergenic detergents suitable for Ihram.',
          'Gentle air-drying keeps cotton terry soft and breathable in Makkah weather.',
        ],
      },
      {
        title: 'Abaya & thobe preservation',
        intro: 'Keep your thobes crisp and your abayas flowing with delicate fabric care.',
        bullets: [
          'Delicate dry-cleaning and gentle cycles protect embroidery and dark fabrics.',
          'Color-safe washing prevents fading on black abayas and bright white thobes.',
          'Professional steam pressing removes creases without leaving shine marks.',
        ],
      },
      {
        title: 'Optimizing your time at Al-Haram',
        intro: 'Spend your precious hours at Masjid Al-Haram instead of worrying about laundry.',
        bullets: [
          'Coordinate pickups easily around prayer times right from your hotel lobby.',
          'Book a morning pickup before Fajr or Dhuhr for convenient same-day return.',
          'Use our 1-hour or 12-hour express options when your schedule is tight.',
        ],
      },
      {
        title: 'Smart packing advice for Hajj & Umrah',
        intro: 'Pack lighter for Hajj and Umrah by relying on fast 24/7 hotel laundry.',
        bullets: [
          'Bring 3–4 versatile, breathable outfits instead of overpacking heavy suitcases.',
          'Choose lightweight cotton and linen fabrics that wash and dry cleanly.',
          'Rotate garments every 2–3 days with free pickup so your wardrobe stays fresh.',
        ],
      },
      {
        title: 'Staying fresh in Makkah heat',
        intro: 'Makkah’s warm climate makes frequent garment refreshing essential.',
        bullets: [
          'Air out garments after returning from Tawaf or Sa’i before bagging.',
          'Cycle worn clothes quickly to prevent sweat stains from setting into fibers.',
          'Schedule timely WhatsApp pickups anytime — we operate 24 hours a day.',
        ],
      },
    ],
    ctaTitle: 'Need specific garment advice?',
    ctaSub: 'Ask our fabric-care specialists about delicate garments, Ihram, or stain removal.',
    ctaBtn: 'Get Expert Advice on WhatsApp',
  },
  ar: {
    eyebrow: 'دليل العناية',
    title: 'دليل الغسيل لرحلتك الروحانية',
    lead: 'نصائح عملية للعناية بملابس الحجاج والمعتمرين في مكة المكرمة لتتفرغ للعبادة.',
    items: [
      {
        title: 'العناية بملابس الإحرام',
        intro: 'تتطلب ملابس الإحرام تنظيفاً لطيفاً ونقياً دون أي عطور أو مواد قاسية.',
        bullets: [
          'غسل الإحرام بشكل منفصل تماماً للحفاظ على بياضه النقي.',
          'استخدام منظفات خالية من العطور بنسبة 100% ومناسبة للإحرام.',
          'تجفيف لطيف يحافظ على نعومة القطن وتهويته في أجواء مكة.',
        ],
      },
      {
        title: 'الحفاظ على العباءة والثوب',
        intro: 'حافظ على أناقة ثيابك وعباءاتك مع عناية خاصة بالأقمشة الحساسة.',
        bullets: [
          'دورات غسيل لطيفة وتنظيف جاف لحماية التطريز والأقمشة الداكنة.',
          'غسيل يحافظ على ثبات اللون الأسود للعباءات والبياض الناصع للثياب.',
          'كي بالبخار الاحترافي لإزالة التجاعيد دون ترك آثار لمعان.',
        ],
      },
      {
        title: 'استثمار وقتك في المسجد الحرام',
        intro: 'اقضِ أوقاتك الثمينة في المسجد الحرام ودع مهمة الغسيل علينا.',
        bullets: [
          'تنسيق مواعيد الاستلام بسهولة بما يتوافق مع أوقات الصلاة.',
          'حجز استلام صباحي للاستلام في نفس اليوم بكل راحة.',
          'خيارات سريعة خلال ساعة أو 12 ساعة عند ضيق الوقت.',
        ],
      },
      {
        title: 'نصائح ذكية لحزم الأمتعة',
        intro: 'سافر بأمتعة أخف واعتمد على خدمة الغسيل المتاحة على مدار الساعة.',
        bullets: [
          'احمل 3 إلى 4 أطقم مريحة بدلاً من الحقائب الثقيلة.',
          'اختر أقمشة قطنية وكتانية خفيفة ومناسبة لأجواء مكة.',
          'استفد من الاستلام المجاني كل يومين لتبقى ملابسك نظيفة دائماً.',
        ],
      },
      {
        title: 'البقاء منتعشاً في أجواء مكة',
        intro: 'مناخ مكة الدافئ يجعل تجديد الملابس بانتظام أمراً ضرورياً.',
        bullets: [
          'تهوية الملابس بعد العودة من الحرم قبل وضعها في كيس الغسيل.',
          'غسل الملابس المتعرقة سريعاً لمنع ثبات البقع في الأنسجة.',
          'اطلب الاستلام في أي وقت عبر واتساب على مدار 24 ساعة.',
        ],
      },
    ],
    ctaTitle: 'هل تحتاج نصيحة خاصة؟',
    ctaSub: 'اسأل خبراء العناية بالأقمشة لدينا حول الإحرام أو الملابس الحساسة.',
    ctaBtn: 'احصل على نصيحة عبر واتساب',
  },
}

export default function PilgrimGuide() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="guide" className="bg-[#F0F4F1] border-y border-[#0B241A]/6">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">
            <BookOpen size={13} />
            {t.eyebrow}
          </span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        <div className="max-w-[780px] mx-auto space-y-3.5 mb-10">
          {t.items.map((item, idx) => (
            <details key={item.title} className="modern-accordion" open={idx === 0}>
              <summary>
                <span className="text-[0.98rem]">{item.title}</span>
                <ChevronDown
                  size={19}
                  className="acc-chevron text-[#114232] transition-transform duration-200 shrink-0"
                />
              </summary>
              <div className="px-6 py-5 bg-white text-[#4A5D54] text-sm leading-relaxed border-t border-[#0B241A]/6">
                <p className="mb-3.5 text-[#0D1F17] font-semibold">{item.intro}</p>
                <ul className="space-y-2 list-none p-0 m-0">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>

        {/* Advice Card */}
        <div className="max-w-[640px] mx-auto bg-white rounded-3xl p-7 sm:p-8 text-center border border-[#0B241A]/8 shadow-sm">
          <h3 className="font-display font-bold text-xl text-[#0B241A] mb-2">
            {t.ctaTitle}
          </h3>
          <p className="text-[#4A5D54] text-sm mb-5">{t.ctaSub}</p>
          <WhatsAppButton
            isGeneral
            label={t.ctaBtn}
            size="md"
            variant="primary"
          />
        </div>
      </div>
    </section>
  )
}
