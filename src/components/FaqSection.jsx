import { useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'FAQ',
    title: 'Laundry Service FAQs',
    sub: 'Find quick answers to common questions about our separate washing, Ihram care, 24/7 pickup, and hotel delivery in Makkah.',
    cta: 'Ask Us on WhatsApp',
    faqs: [
      {
        q: "Do you wash each customer's laundry separately?",
        a: "Yes. Every customer's laundry is washed, dried, and packed completely separately to ensure maximum hygiene and prevent mixing.",
      },
      {
        q: 'Do you provide special care for Ihram garments?',
        a: 'Yes. Sacred Ihram items are washed individually using 100% gentle, fragrance-free, hypoallergenic detergents to maintain purity and softness.',
      },
      {
        q: 'How does hotel pickup and delivery work?',
        a: 'Simply message us on WhatsApp with your hotel name and room number. Our team collects your laundry within 15 minutes and delivers it back fresh and neatly packed.',
      },
      {
        q: 'How long does the laundry process take?',
        a: 'Standard orders are completed within 24 hours. Same-day (12-hour), 5-hour rapid, and 1-hour urgent express options are available 24/7.',
      },
      {
        q: 'What areas do you serve in Makkah?',
        a: 'We serve all major zones across Makkah — including Clock Tower (Abraj Al Bait), Jabal Omar, Al Safwah, Ajyad, Misfalah, Kudai, Aziziyah, Rusaifah, and Maabda.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'Pay conveniently upon delivery — we accept cash as well as all major credit, debit, and Mada cards, with no minimum order weight.',
      },
    ],
  },
  ar: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'أسئلة متكررة حول خدمة الغسيل',
    sub: 'إجابات سريعة على أكثر الأسئلة شيوعاً حول الغسيل المنفصل والعناية بالإحرام والاستلام والتوصيل في مكة.',
    cta: 'اسألنا عبر واتساب',
    faqs: [
      {
        q: 'هل تغسلون ملابس كل عميل بشكل منفصل؟',
        a: 'نعم، يتم غسل وتجفيف وتغليف ملابس كل عميل بشكل منفصل تماماً لضمان أعلى مستويات النظافة ومنع اختلاط الملابس.',
      },
      {
        q: 'هل تقدمون عناية خاصة لملابس الإحرام؟',
        a: 'نعم، تُغسل ملابس الإحرام الشريف بشكل فردي باستخدام منظفات لطيفة وخالية تماماً من العطور للحفاظ على نقائها ونعومتها.',
      },
      {
        q: 'كيف تعمل خدمة الاستلام والتوصيل للفنادق؟',
        a: 'أرسل لنا اسم فندقك ورقم غرفتك عبر واتساب، وسيصل فريقنا خلال 15 دقيقة لاستلام الملابس وإعادتها نظيفة ومغلفة بعناية.',
      },
      {
        q: 'كم تستغرق عملية الغسيل والتسليم؟',
        a: 'الخدمة القياسية خلال 24 ساعة، كما نوفر خدمة نفس اليوم (12 ساعة) والغسيل السريع (5 ساعات) وخدمة الطوارئ خلال ساعة واحدة.',
      },
      {
        q: 'ما هي المناطق التي تغطونها في مكة المكرمة؟',
        a: 'نغطي جميع مناطق وفنادق مكة بما فيها برج الساعة، جبل عمر، أبراج الصفوة، أجياد، المسفلة، كدي، العزيزية، الرصيفة والمعابدة.',
      },
      {
        q: 'ما هي طرق الدفع المتاحة؟',
        a: 'يمكنك الدفع بكل سهولة عند الاستلام نقداً أو ببطاقات مدى والائتمان، ولا يوجد حد أدنى لوزن الطلب.',
      },
    ],
  },
}

export default function FaqSection() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="py-14 md:py-20 bg-[#F2EFE7]/70 border-y border-[#0B3B2E]/6">
      <div className="page-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="eyebrow-pill mb-4">{t.eyebrow}</div>
            <h2
              className="font-display font-bold text-[#0B3B2E] leading-[1.12] mb-4"
              style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3rem)' }}
            >
              {t.title}
            </h2>
            <p className="text-[#4E635A] text-base leading-relaxed mb-7 max-w-md">
              {t.sub}
            </p>
            <WhatsAppButton
              isGeneral
              label={t.cta}
              size="md"
              variant="emerald"
            />
          </Reveal>

          <StaggerGrid className="lg:col-span-7 space-y-3.5" stagger={0.06}>
            {t.faqs.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <StaggerItem
                  key={item.q}
                  className={`rounded-[22px] bg-white border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-[#C89D46]/60 shadow-lg shadow-[#0B3B2E]/8'
                      : 'border-[#0B3B2E]/10 hover:border-[#C89D46]/40'
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-start bg-transparent border-0 cursor-pointer"
                    >
                      <span className="font-bold text-[0.98rem] sm:text-base text-[#0B3B2E] leading-snug">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isOpen
                            ? 'bg-[#0B3B2E] text-[#E5C170] rotate-180'
                            : 'bg-[#FBF5E6] text-[#8C6820]'
                        }`}
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <Motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 text-[#4E635A] text-sm sm:text-[0.95rem] leading-relaxed border-t border-[#0B3B2E]/6">
                          <p className="pt-4 m-0">{item.a}</p>
                        </div>
                      </Motion.div>
                    )}
                  </AnimatePresence>
                </StaggerItem>
              )
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  )
}
