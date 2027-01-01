import { Star } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: '4.9 / 5 Rating',
    title: 'Trusted by pilgrims & residents',
    lead: 'Hear from guests across Makkah hotels and neighborhoods who rely on Easy Laundry every day.',
    reviews: [
      {
        quote:
          'Picked up right from our Clock Tower hotel lobby in 10 minutes and returned everything folded and smelling fresh the same evening.',
        name: 'Abdullah Mansour',
        role: 'Clock Tower Guest',
      },
      {
        quote:
          'My Ihram came back spotless and completely fragrance-free. Truly thoughtful service for Umrah pilgrims.',
        name: 'Sarah Al-Otaibi',
        role: 'Jabal Omar Resident',
      },
      {
        quote:
          'Ordered at 1 AM after Tawaf and they still responded within two minutes on WhatsApp. Absolute lifesavers!',
        name: 'Mohammed Al-Zahrani',
        role: 'Al Safwah Towers',
      },
      {
        quote:
          'Best laundry service in Makkah. Crisp steam pressing on my thobes and zero delivery fees.',
        name: 'Fahad Bin Khalid',
        role: 'Hilton Makkah Guest',
      },
      {
        quote:
          'Our family of five used Easy Laundry three times during our stay. Always punctual, polite, and immaculate.',
        name: 'Lujain Al-Harbi',
        role: 'Swissotel Makkah',
      },
      {
        quote:
          'Used the 60-minute Super Express before our flight from Jeddah. Everything arrived neatly packed on time.',
        name: 'Sultan Al-Amri',
        role: 'Aziziyah District',
      },
      {
        quote:
          'They handled my delicate embroidered abayas with extreme care. No shrinkage, no fading, just perfection.',
        name: 'Amal Al-Dossari',
        role: 'Misfalah Hotel Guest',
      },
      {
        quote:
          'Super easy WhatsApp booking in English and Arabic. Clear communication from pickup to drop-off.',
        name: 'Waleed Al-Sudairi',
        role: 'Kudai Visitor',
      },
      {
        quote:
          'Reliable, hygienic, and genuinely caring staff. I recommend Easy Laundry to everyone visiting Makkah.',
        name: 'Nourah Al-Saud',
        role: 'Al Awali Resident',
      },
    ],
  },
  ar: {
    eyebrow: 'تقييم 4.9 / 5',
    title: 'موثوق من الحجاج والمقيمين',
    lead: 'اقرأ آراء ضيوف فنادق وأحياء مكة الذين يعتمدون على إيزي لوندري يومياً.',
    reviews: [
      {
        quote:
          'تم الاستلام من لوبي فندق برج الساعة خلال 10 دقائق وعادت الملابس مطوية ونظيفة في نفس المساء.',
        name: 'عبدالله منصور',
        role: 'نزيل برج الساعة',
      },
      {
        quote:
          'عاد الإحرام ناصع البياض وخالياً تماماً من العطور. خدمة راقية ومراعية لاحتياجات المعتمرين.',
        name: 'سارة العتيبي',
        role: 'جبل عمر',
      },
      {
        quote:
          'طلبت الساعة الواحدة فجراً بعد الطواف وردوا عليّ خلال دقيقتين عبر واتساب. خدمة رائعة بحق!',
        name: 'محمد الزهراني',
        role: 'أبراج الصفوة',
      },
      {
        quote:
          'أفضل مغسلة في مكة. كي بالبخار ممتاز للثياب بدون أي رسوم توصيل إضافية.',
        name: 'فهد بن خالد',
        role: 'نزيل هيلتون مكة',
      },
      {
        quote:
          'استخدمت عائلتنا الخدمة ثلاث مرات خلال إقامتنا. دائماً دقيقون ومهذبون وجودة عالية.',
        name: 'لجين الحربي',
        role: 'سويس أوتيل مكة',
      },
      {
        quote:
          'جربت خدمة الـ 60 دقيقة قبل رحلتنا ووصلت الملابس مغلفة ومرتبة في الوقت المحدد.',
        name: 'سلطان العمري',
        role: 'حي العزيزية',
      },
      {
        quote:
          'تعاملوا مع عباءاتي المطرزة بعناية فائقة دون أي بهتان أو انكماش.',
        name: 'أمل الدوسري',
        role: 'المسفلة',
      },
      {
        quote:
          'حجز سهل جداً عبر واتساب بالعربية والإنجليزية وتواصل واضح حتى التسليم.',
        name: 'وليد السديري',
        role: 'كدي',
      },
      {
        quote:
          'موثوقية ونظافة وفريق عمل متعاون جداً. أنصح بها لكل زائر لمكة المكرمة.',
        name: 'نورة آل سعود',
        role: 'العوالي',
      },
    ],
  },
}

export default function Testimonials() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="reviews" className="bg-white">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">
            <Star size={13} fill="currentColor" className="text-[#C8A24A]" />
            {t.eyebrow}
          </span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.reviews.map((rev) => (
            <div
              key={rev.name}
              className="modern-card rounded-3xl p-6 flex flex-col justify-between bg-[#F8FAF8]"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#C8A24A] mb-3.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-[#0D1F17]/90 text-sm leading-relaxed mb-5">
                  “{rev.quote}”
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-[#0B241A]/8">
                <div className="w-9 h-9 rounded-full bg-[#114232] text-[#E8CE88] font-bold text-xs flex items-center justify-center shrink-0">
                  {rev.name.slice(0, 1)}
                </div>
                <div>
                  <div className="font-bold text-[#0D1F17] text-sm leading-tight">
                    {rev.name}
                  </div>
                  <div className="text-[#16A34A] text-xs font-semibold mt-0.5">
                    {rev.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
