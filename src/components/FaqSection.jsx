import { ChevronDown, HelpCircle, Phone } from 'lucide-react'
import WhatsAppButton, { WHATSAPP_NUMBER } from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'FAQ',
    title: 'Common questions & answers',
    lead: 'Everything you need to know about our 24/7 pickup, garment care, and delivery in Makkah.',
    faqs: [
      {
        q: 'How do I schedule a pickup?',
        a: 'Simply tap any WhatsApp button on this page or call us directly with your hotel name and room number. We confirm within 2 minutes across all Makkah districts.',
      },
      {
        q: 'What are your operating hours?',
        a: 'We operate 24 hours a day, 7 days a week — including late nights, early mornings before Fajr, weekends, and Ramadan/Hajj peak seasons.',
      },
      {
        q: 'What is your turnaround time?',
        a: 'Standard service is returned within 24 hours. Same-day 12-hour care and 1–3 hour Super Express options are available whenever you are in a hurry.',
      },
      {
        q: 'Do you clean delicate items like Ihram?',
        a: 'Yes! We specialize in sacred Ihram sets (washed separately with 100% fragrance-free detergent), thobes, abayas, and formal wear.',
      },
      {
        q: 'Which areas in Makkah do you serve?',
        a: 'We provide free collection and delivery to every hotel, residence, and neighborhood in Makkah — including Clock Tower, Jabal Omar, Ajyad, Misfalah, Kudai, Aziziyah, Rusaifah, and Maabda.',
      },
      {
        q: 'Is there a minimum order size?',
        a: 'No minimum weight requirement — whether you have a single Ihram set, one thobe for pressing, or full family bags, we are happy to help.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'You pay conveniently upon delivery — we accept cash on delivery as well as all major credit and debit cards.',
      },
    ],
    ctaTitle: 'Still have questions?',
    ctaSub: 'Our friendly 24/7 support team speaks English, Arabic, and Urdu.',
    waBtn: 'Message Us on WhatsApp',
    callBtn: 'Give Us a Call',
  },
  ar: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'إجابات على أسئلتك الشائعة',
    lead: 'كل ما تحتاج معرفته حول خدمة الاستلام والتوصيل والعناية بالملابس في مكة على مدار الساعة.',
    faqs: [
      {
        q: 'كيف أحجز موعد استلام؟',
        a: 'اضغط على أي زر واتساب في الصفحة أو اتصل بنا مباشرة مع اسم الفندق ورقم الغرفة، ونؤكد لك خلال دقيقتين.',
      },
      {
        q: 'ما هي ساعات العمل لديكم؟',
        a: 'نعمل على مدار 24 ساعة طوال أيام الأسبوع بما في ذلك الفجر والليل ومواسم رمضان والحج.',
      },
      {
        q: 'ما هي مدة تسليم الملابس؟',
        a: 'الخدمة العادية خلال 24 ساعة، كما تتوفر خدمة نفس اليوم خلال 12 ساعة وخدمة الإكسبريس السريعة خلال 1 إلى 3 ساعات.',
      },
      {
        q: 'هل تنظفون القطع الحساسة مثل الإحرام؟',
        a: 'نعم، نتخصص في غسيل الإحرام بشكل منفصل وبمنظفات خالية من العطور، وكذلك الثياب والعباءات.',
      },
      {
        q: 'ما هي المناطق التي تغطونها في مكة؟',
        a: 'نقدم استلاماً وتوصيلاً مجانياً لجميع فنادق وأحياء مكة بما فيها برج الساعة وجبل عمر وأجياد والمسفلة وكدي والعزيزية.',
      },
      {
        q: 'هل يوجد حد أدنى لحجم الطلب؟',
        a: 'لا يوجد حد أدنى للوزن — سواء كانت قطعة واحدة أو حقائب عائلة كاملة، يسعدنا خدمتك.',
      },
      {
        q: 'ما هي طرق الدفع المتاحة؟',
        a: 'يمكنك الدفع بكل سهولة عند الاستلام نقداً أو ببطاقات الائتمان والمدى.',
      },
    ],
    ctaTitle: 'هل لديك المزيد من الأسئلة؟',
    ctaSub: 'فريق الدعم متاح 24/7 باللغات العربية والإنجليزية والأوردو.',
    waBtn: 'راسلنا على واتساب',
    callBtn: 'اتصل بنا الآن',
  },
}

export default function FaqSection() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="faq" className="bg-[#F8FAF8] border-t border-[#0B241A]/6">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">
            <HelpCircle size={13} />
            {t.eyebrow}
          </span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        <div className="max-w-[780px] mx-auto space-y-3.5 mb-10">
          {t.faqs.map((item, idx) => (
            <details key={item.q} className="modern-accordion" open={idx === 0}>
              <summary>
                <span className="text-[0.98rem]">{item.q}</span>
                <ChevronDown
                  size={19}
                  className="acc-chevron text-[#114232] transition-transform duration-200 shrink-0"
                />
              </summary>
              <div className="px-6 py-5 bg-white text-[#4A5D54] text-sm leading-relaxed border-t border-[#0B241A]/6">
                {item.a}
              </div>
            </details>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="max-w-[600px] mx-auto bg-white rounded-3xl p-7 sm:p-8 text-center border border-[#0B241A]/8 shadow-sm">
          <h3 className="font-display font-bold text-xl text-[#0B241A] mb-2">
            {t.ctaTitle}
          </h3>
          <p className="text-[#4A5D54] text-sm mb-6">{t.ctaSub}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <WhatsAppButton
              isGeneral
              label={t.waBtn}
              size="md"
              variant="primary"
              className="flex-1"
            />
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F8FAF8] text-[#114232] border border-[#114232]/20 font-semibold text-[0.95rem] transition no-underline"
            >
              <Phone size={17} />
              <span>{t.callBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
