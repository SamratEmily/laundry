import { Star, Quote } from 'lucide-react'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Reviews',
    title: 'What Our Customers Say About Our Service',
    ratingBadge: '4.9 ★ Google Reviews • 12,000+ Pilgrims Served',
    reviews: [
      {
        quote:
          'Booking through WhatsApp was effortless, and the pickup arrived at our Clock Tower lobby in 10 minutes. Fresh clothes, quick delivery, and very respectful staff.',
        name: 'Abdullah Al-Qahtani',
        role: 'Clock Tower Hotel Guest',
        initials: 'AQ',
      },
      {
        quote:
          'I really appreciated their fast response and professional handling. The team treated my thobes and Ihram carefully, and the steam pressing quality was immaculate.',
        name: 'Faisal Al-Harbi',
        role: 'Jabal Omar Visitor',
        initials: 'FH',
      },
      {
        quote:
          'Reliable service with clear communication from start to finish. Their separate washing process gives total peace of mind that garments are handled hygienically.',
        name: 'Saad Al-Ghamdi',
        role: 'Al Safwah Towers Guest',
        initials: 'SG',
      },
      {
        quote:
          'Excellent laundry service near Masjid Al-Haram. Ordered after midnight following Tawaf — picked up on time, cleaned properly, and delivered neatly packed.',
        name: 'Mohammed Al-Otaibi',
        role: 'Umrah Pilgrim',
        initials: 'MO',
      },
    ],
  },
  ar: {
    eyebrow: 'آراء العملاء',
    title: 'ماذا يقول عملاؤنا عن خدماتنا',
    ratingBadge: 'تقييم 4.9 ★ على جوجل • أكثر من 12,000 حاج ومعتمر',
    reviews: [
      {
        quote:
          'الحجز عبر واتساب كان في غاية السهولة، ووصل المندوب إلى لوبي فندق برج الساعة خلال 10 دقائق. ملابس منعشة وتوصيل سريع وفريق محترم جداً.',
        name: 'عبدالله القحطاني',
        role: 'نزيل فنادق برج الساعة',
        initials: 'ع ق',
      },
      {
        quote:
          'أعجبتني سرعة الاستجابة والاحترافية العالية. تعامل الفريق مع ثيابي وإحرامي بعناية فائقة، وكانت جودة الكي بالبخار ممتازة للغاية.',
        name: 'فيصل الحربي',
        role: 'زائر جبل عمر',
        initials: 'ف ح',
      },
      {
        quote:
          'خدمة موثوقة وتواصل واضح من البداية حتى التسليم. نظام الغسيل المنفصل يمنحك راحة بال تامة حول نظافة ملابسك.',
        name: 'سعد الغامدي',
        role: 'نزيل أبراج الصفوة',
        initials: 'س غ',
      },
      {
        quote:
          'أفضل خدمة غسيل بالقرب من المسجد الحرام. طلبت بعد منتصف الليل بعد الطواف وتم الاستلام والتسليم في الموعد بتغليف أنيق.',
        name: 'محمد العتيبي',
        role: 'معتمر',
        initials: 'م ع',
      },
    ],
  },
}

export default function Testimonials() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="reviews" className="py-14 md:py-20">
      <div className="page-wrap">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div className="max-w-xl">
            <div className="eyebrow-pill mb-4">{t.eyebrow}</div>
            <h2
              className="font-display font-bold text-[#0B3B2E] leading-[1.12] m-0"
              style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3rem)' }}
            >
              {t.title}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#C89D46]/35 shadow-sm text-xs sm:text-sm font-bold text-[#0B3B2E] self-start md:self-auto">
            <Star size={15} className="fill-[#C89D46] text-[#C89D46] shrink-0" />
            <span>{t.ratingBadge}</span>
          </div>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6" stagger={0.08}>
          {t.reviews.map((rev) => (
            <StaggerItem
              key={rev.name}
              className="luxury-card rounded-[26px] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-1 text-[#C89D46]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} className="fill-[#C89D46]" />
                    ))}
                  </div>
                  <Quote size={26} className="text-[#0B3B2E]/15" />
                </div>

                <p className="text-[#0E1B16] text-[0.98rem] sm:text-base leading-relaxed mb-7">
                  “{rev.quote}”
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-5 border-t border-[#0B3B2E]/8">
                <div className="w-11 h-11 rounded-full bg-[#0B3B2E] text-[#E5C170] font-bold text-sm flex items-center justify-center shrink-0 ring-2 ring-[#C89D46]/30">
                  {rev.initials}
                </div>
                <div>
                  <div className="font-bold text-sm text-[#0B3B2E]">{rev.name}</div>
                  <div className="text-xs font-semibold text-[#C89D46] mt-0.5">
                    {rev.role}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}
