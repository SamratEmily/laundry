import { Shirt, Star, Crown, CheckCircle2, Sparkles } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Transparent Pricing',
    titleStart: 'Simple, Honest',
    titleGold: 'Pricing',
    sub: 'No hidden fees. No surprises. Just clean clothes at fair prices.',
    mostPopular: 'Most Popular',
    unit: 'SAR/kg',
    specialTitle: 'Special Item Pricing',
    specialSub: 'Tailored rates for specific garments — common for Hajj & Umrah pilgrims.',
    bookItem: 'Book Item',
    minimumNote:
      'Minimum order: 3 kg for per-kg packages. All prices include free hotel pickup & delivery within Makkah service zones.',
    packages: [
      {
        name: 'Basic',
        icon: Shirt,
        price: '12',
        tagline: 'Great value for everyday clothes',
        featured: false,
        btnLabel: 'Book Basic',
        features: [
          'Wash & Fold',
          'Regular detergent',
          '24-hour turnaround',
          'Free pickup',
          'Hotel delivery',
        ],
      },
      {
        name: 'Premium',
        icon: Star,
        price: '18',
        tagline: 'Best seller — most pilgrims choose this',
        featured: true,
        btnLabel: 'Book Premium',
        features: [
          'Wash, Dry & Fold',
          'Premium detergent',
          '18-hour turnaround',
          'Free pickup & delivery',
          'Fabric softener included',
          'Individual item bagging',
        ],
      },
      {
        name: 'VIP',
        icon: Crown,
        price: '25',
        tagline: 'White-glove treatment for your finest garments',
        featured: false,
        btnLabel: 'Book VIP',
        features: [
          'Wash, Dry, Iron & Fold',
          'Luxury detergent',
          '12-hour express turnaround',
          'Priority pickup (15 min)',
          'Fabric softener & perfume',
          'Individual garment care',
          'Stain treatment included',
          'Branded packaging',
        ],
      },
    ],
    specialItems: [
      {
        name: 'Ihram (Top + Bottom)',
        desc: 'Gentle fragrance-free wash + fold',
        price: '15 SAR',
      },
      {
        name: 'Formal Wear / Thobe',
        desc: 'Washed, steam-pressed & hung',
        price: '10 SAR',
      },
      {
        name: 'Abaya / Jalabiya',
        desc: 'Delicate care cycle + steam press',
        price: '15 SAR',
      },
      {
        name: 'Bed Sheets / Linen',
        desc: 'Hygienic hot wash & crisp fold',
        price: '20 SAR',
      },
    ],
  },
  ar: {
    eyebrow: 'أسعار شفافة',
    titleStart: 'أسعار بسيطة',
    titleGold: 'وصادقة',
    sub: 'لا رسوم خفية. لا مفاجآت. فقط ملابس نظيفة بأسعار عادلة.',
    mostPopular: 'الأكثر شعبية',
    unit: 'ريال/كغ',
    specialTitle: 'أسعار القطع الخاصة',
    specialSub: 'أسعار مخصصة لملابس معينة — شائعة لحجاج ومعتمرين بيت الله الحرام.',
    bookItem: 'اطلب الآن',
    minimumNote:
      'الحد الأدنى لباقات الكيلو: 3 كغ. جميع الأسعار تشمل الاستلام والتوصيل المجاني داخل مناطق الخدمة في مكة.',
    packages: [
      {
        name: 'الأساسية',
        icon: Shirt,
        price: '12',
        tagline: 'قيمة ممتازة للملابس اليومية',
        featured: false,
        btnLabel: 'احجز الأساسية',
        features: [
          'غسيل وطي',
          'منظف قياسي',
          'تسليم خلال 24 ساعة',
          'استلام مجاني',
          'توصيل للفندق',
        ],
      },
      {
        name: 'بريميوم',
        icon: Star,
        price: '18',
        tagline: 'الأكثر مبيعاً — اختيار معظم الحجاج والمعتمرين',
        featured: true,
        btnLabel: 'احجز بريميوم',
        features: [
          'غسيل وتجفيف وطي',
          'منظف ممتاز فاخر',
          'تسليم خلال 18 ساعة',
          'استلام وتوصيل مجاني',
          'منعم أقمشة مشمول',
          'تغليف فردي للملابس',
        ],
      },
      {
        name: 'VIP الفاخرة',
        icon: Crown,
        price: '25',
        tagline: 'عناية فائقة لأفخر ملابسك وثيابك',
        featured: false,
        btnLabel: 'احجز VIP',
        features: [
          'غسيل وتجفيف وكي وطي',
          'منظف فاخر مخصص',
          'تسليم إكسبريس خلال 12 ساعة',
          'أولوية الاستلام (15 دقيقة)',
          'منعم أقمشة وعطر فاخر',
          'عناية فردية لكل قطعة',
          'معالجة البقع مشمولة',
          'تغليف فاخر بعلامة مغسلة عفرين',
        ],
      },
    ],
    specialItems: [
      {
        name: 'طقم الإحرام (إزار + رداء)',
        desc: 'غسيل لطيف خالٍ من العطور + طي',
        price: '15 ريال',
      },
      {
        name: 'ثوب / ملابس رسمية',
        desc: 'غسيل وكي بالبخار وتعليق',
        price: '10 ريال',
      },
      {
        name: 'عباءة / جلابية',
        desc: 'دورة عناية حساسة + كي بالبخار',
        price: '15 ريال',
      },
      {
        name: 'مفارش وأغطية سرير',
        desc: 'غسيل صحي ساخن وطي أنيق',
        price: '20 ريال',
      },
    ],
  },
}

export default function Pricing() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="pricing" className="py-14 md:py-20">
      <div className="page-wrap">
        {/* Heading */}
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="eyebrow-pill mb-4">{t.eyebrow}</div>
          <h2
            className="font-display font-bold text-[#0B3B2E] leading-[1.12] mb-3"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.3rem)' }}
          >
            {t.titleStart}{' '}
            <span className="text-[#C89D46]">{t.titleGold}</span>
          </h2>
          <p className="text-[#4E635A] text-base m-0">{t.sub}</p>
        </Reveal>

        {/* 3 Tiered Pricing Cards */}
        <StaggerGrid
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch mb-16"
          stagger={0.09}
        >
          {t.packages.map((pkg) => {
            const Icon = pkg.icon
            return (
              <StaggerItem
                key={pkg.name}
                className={`relative rounded-[28px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  pkg.featured
                    ? 'emerald-gradient text-white shadow-2xl shadow-[#0B3B2E]/25 ring-2 ring-[#C89D46]/65 mt-2 lg:mt-0 lg:-translate-y-2'
                    : 'luxury-card text-[#0E1B16]'
                }`}
              >
                {/* Floating Most Popular Badge */}
                {pkg.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#C89D46] text-[#07241C] text-xs font-extrabold shadow-md whitespace-nowrap">
                    <Star size={12} className="fill-current" />
                    <span>{t.mostPopular}</span>
                  </div>
                )}

                <div>
                  {/* Icon + Package Header */}
                  <div className="flex items-start gap-3.5 mb-6">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        pkg.featured
                          ? 'bg-[#C89D46]/20 text-[#E5C170] ring-1 ring-[#E5C170]/35'
                          : 'bg-[#FBF5E6] text-[#0B3B2E] ring-1 ring-[#C89D46]/30'
                      }`}
                    >
                      <Icon size={21} strokeWidth={1.9} />
                    </div>
                    <div>
                      <h3
                        className={`font-bold text-xl leading-tight m-0 ${
                          pkg.featured ? 'text-white' : 'text-[#0B3B2E]'
                        }`}
                      >
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-xs mt-1 m-0 ${
                          pkg.featured ? 'text-white/75' : 'text-[#4E635A]'
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-current/10">
                    <span
                      className={`font-display font-bold text-5xl leading-none ${
                        pkg.featured ? 'text-[#E5C170]' : 'text-[#0B3B2E]'
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        pkg.featured ? 'text-white/75' : 'text-[#4E635A]'
                      }`}
                    >
                      {t.unit}
                    </span>
                  </div>

                  {/* Features Checklist */}
                  <ul className="space-y-3 list-none p-0 m-0 mb-8">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-center gap-2.5 text-sm ${
                          pkg.featured ? 'text-white/90' : 'text-[#0E1B16]/85'
                        }`}
                      >
                        <CheckCircle2
                          size={16}
                          className={`shrink-0 ${
                            pkg.featured ? 'text-[#E5C170]' : 'text-[#16A34A]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <WhatsAppButton
                  packageName={`${pkg.name} (${pkg.price} ${t.unit})`}
                  label={pkg.btnLabel}
                  size="md"
                  variant={pkg.featured ? 'gold' : 'ivory'}
                  showWhatsAppIcon
                  className="w-full"
                />
              </StaggerItem>
            )
          })}
        </StaggerGrid>

        {/* Special Item Pricing */}
        <Reveal className="bg-[#F2EFE7]/85 border border-[#0B3B2E]/10 rounded-[28px] p-6 sm:p-9">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] uppercase text-[#C89D46] mb-2">
              <Sparkles size={13} />
              <span>Hajj &amp; Umrah Essentials</span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B3B2E] mb-1.5">
              {t.specialTitle}
            </h3>
            <p className="text-[#4E635A] text-sm m-0">{t.specialSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {t.specialItems.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl p-5 border border-[#0B3B2E]/8 shadow-xs flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="font-bold text-sm text-[#0B3B2E] leading-snug m-0">
                      {item.name}
                    </h4>
                    <span className="font-extrabold text-sm text-[#C89D46] whitespace-nowrap shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-xs text-[#4E635A] m-0 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <WhatsAppButton
                  serviceType={`${item.name} (${item.price})`}
                  label={t.bookItem}
                  size="sm"
                  variant="emerald"
                  className="w-full"
                />
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#4E635A] font-medium m-0">
            {t.minimumNote}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
