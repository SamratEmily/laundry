import { useState } from 'react'
import { MapPin, Clock, Zap, Search, Expand } from 'lucide-react'
import WhatsAppButton, { buildWhatsAppHref, OWNER_NAME } from './WhatsAppButton'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'
import { useLightbox } from '../context/LightboxContext'
import afrinTeamImg from '../assets/afrin-laundry-team.webp'

const BADGE_STYLES = {
  green: 'bg-[#16A34A] text-white',
  gold: 'bg-[#C89D46] text-white',
  emerald: 'bg-[#0B3B2E] text-[#E5C170]',
}

const COPY = {
  en: {
    splitEyebrow: 'Trusted Service',
    splitTitle: 'Quality Service Designed for Your Daily Comfort',
    splitDesc:
      'Our team is committed to providing efficient service, clear communication in English, Arabic, and Urdu, and consistent garment care tailored around your schedule in Makkah.',
    splitBtn: 'Schedule A Pickup',
    zonesEyebrow: 'Service Coverage',
    zonesTitle: 'We Cover All of Makkah’s Key Zones',
    zonesSub:
      'From the heart of the Haram to residential districts — fast hotel pickup and reliable delivery.',
    mostRequested: 'Most Requested',
    pickupLabel: 'Pickup',
    deliveryLabel: 'Delivery',
    zones: [
      {
        icon: '🕌',
        name: 'Clock Tower / Abraj Al Bait',
        distance: '~10 km from shop',
        badge: 'Fastest',
        badgeTone: 'green',
        pickup: '15 min',
        delivery: '12-18 hrs',
        featured: true,
      },
      {
        icon: '🏨',
        name: 'Jabal Omar',
        distance: '~6 km from shop',
        badge: 'Popular',
        badgeTone: 'gold',
        pickup: '20 min',
        delivery: '12-18 hrs',
      },
      {
        icon: '🏙️',
        name: 'Aziziyah',
        distance: '~9 km from shop',
        badge: 'Covered',
        badgeTone: 'emerald',
        pickup: '25 min',
        delivery: '18-24 hrs',
      },
      {
        icon: '🌆',
        name: 'Shisha / Rusaifa',
        distance: '~5 km from shop',
        badge: 'Covered',
        badgeTone: 'emerald',
        pickup: '30 min',
        delivery: '18-24 hrs',
      },
      {
        icon: '🕋',
        name: 'Misfalah',
        distance: '~1 km from shop',
        badge: 'Fast',
        badgeTone: 'green',
        pickup: '20 min',
        delivery: '12-18 hrs',
      },
      {
        icon: '⭐',
        name: 'Ajyad / Hilton Area',
        distance: '~6 km from shop',
        badge: 'Express',
        badgeTone: 'gold',
        pickup: '15 min',
        delivery: '12-18 hrs',
      },
    ],
    checkerLabel: 'Check instant pickup time for your hotel:',
    checkerPlaceholder: 'Enter your hotel name (e.g. Fairmont, Swissotel, Hilton...)',
    checkerBtn: 'Check Free Pickup',
  },
  ar: {
    splitEyebrow: 'خدمة موثوقة',
    splitTitle: 'جودة خدمة صُممت لراحتك اليومية',
    splitDesc:
      'يلتزم فريقنا بتقديم خدمة فعالة وتواصل واضح بالعربية والإنجليزية والأوردو وعناية مستمرة بملابسك بما يتناسب مع جدولك في مكة.',
    splitBtn: 'احجز استلاماً',
    zonesEyebrow: 'نطاق التغطية في مكة',
    zonesTitle: 'نغطي جميع مناطق مكة الرئيسية',
    zonesSub:
      'من قلب الحرم إلى الأحياء السكنية — استلام سريع من فندقك وتوصيل موثوق.',
    mostRequested: 'الأكثر طلباً',
    pickupLabel: 'الاستلام',
    deliveryLabel: 'التسليم',
    zones: [
      {
        icon: '🕌',
        name: 'برج الساعة / أبراج البيت',
        distance: '~10 كم من المحل',
        badge: 'الأسرع',
        badgeTone: 'green',
        pickup: '15 دقيقة',
        delivery: '12-18 ساعة',
        featured: true,
      },
      {
        icon: '🏨',
        name: 'جبل عمر',
        distance: '~6 كم من المحل',
        badge: 'شائع',
        badgeTone: 'gold',
        pickup: '20 دقيقة',
        delivery: '12-18 ساعة',
      },
      {
        icon: '🏙️',
        name: 'العزيزية',
        distance: '~9 كم من المحل',
        badge: 'مغطى',
        badgeTone: 'emerald',
        pickup: '25 دقيقة',
        delivery: '18-24 ساعة',
      },
      {
        icon: '🌆',
        name: 'شيشة / الرصيفة',
        distance: '~5 كم من المحل',
        badge: 'مغطى',
        badgeTone: 'emerald',
        pickup: '30 دقيقة',
        delivery: '18-24 ساعة',
      },
      {
        icon: '🕋',
        name: 'المسفلة',
        distance: '~1 كم من المحل',
        badge: 'سريع',
        badgeTone: 'green',
        pickup: '20 دقيقة',
        delivery: '12-18 ساعة',
      },
      {
        icon: '⭐',
        name: 'أجياد / منطقة هيلتون',
        distance: '~6 كم من المحل',
        badge: 'إكسبريس',
        badgeTone: 'gold',
        pickup: '15 دقيقة',
        delivery: '12-18 ساعة',
      },
    ],
    checkerLabel: 'تحقق من وقت الاستلام الفوري لفندقك:',
    checkerPlaceholder: 'أدخل اسم فندقك (مثل فيرمونت، سويس أوتيل، هيلتون...)',
    checkerBtn: 'تحقق مجاناً',
  },
}

export default function ServiceZones() {
  const { lang } = useLang()
  const { openLightbox } = useLightbox()
  const t = COPY[lang] || COPY.en
  const [hotel, setHotel] = useState('')

  const handleCheck = (e) => {
    e.preventDefault()
    const loc = hotel.trim()
    const msg = loc
      ? `Assalamu alaikum ${OWNER_NAME}, can you confirm free laundry pickup time for my hotel: ${loc}?`
      : `Assalamu alaikum ${OWNER_NAME}, can you confirm free laundry pickup time for my hotel in Makkah?`
    window.open(buildWhatsAppHref(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="areas" className="py-12 md:py-16">
      <div className="page-wrap space-y-14">
        {/* Split Photo + Warm Gold Card */}
        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" stagger={0.1}>
          <StaggerItem className="lg:col-span-6 rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#0B3B2E] min-h-[240px] sm:min-h-[320px] shadow-xl ring-1 ring-[#C89D46]/25">
            <button
              type="button"
              onClick={() =>
                openLightbox({
                  type: 'image',
                  src: afrinTeamImg,
                  alt: 'Afrin Laundry Makkah pickup and delivery team serving Clock Tower, Jabal Omar, and Ajyad hotels',
                  title: 'Afrin Laundry Makkah Team & Service',
                })
              }
              aria-label="Preview Afrin Laundry Makkah Team photo"
              className="group relative w-full h-full block border-0 p-0 bg-transparent cursor-zoom-in"
            >
              <img
                src={afrinTeamImg}
                alt="Afrin Laundry Makkah pickup and delivery team serving Clock Tower, Jabal Omar, and Ajyad hotels"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 end-4 w-9 h-9 rounded-full bg-[#0B3B2E]/85 text-[#E5C170] backdrop-blur-sm flex items-center justify-center border border-[#E5C170]/30 transition-transform duration-200 group-hover:scale-110">
                <Expand size={14} />
              </span>
            </button>
          </StaggerItem>

          <StaggerItem className="lg:col-span-6 gold-gradient text-[#07241C] rounded-[28px] p-8 sm:p-11 flex flex-col justify-center shadow-xl shadow-[#C89D46]/20">
            <span className="inline-block self-start px-3.5 py-1 rounded-full bg-[#07241C]/12 text-[#07241C] text-[0.7rem] font-extrabold tracking-[0.14em] uppercase mb-5">
              {t.splitEyebrow}
            </span>
            <h2
              className="font-display font-bold text-[#07241C] leading-[1.12] mb-4"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)' }}
            >
              {t.splitTitle}
            </h2>
            <p className="text-[#07241C]/85 text-base leading-relaxed mb-8 max-w-lg">
              {t.splitDesc}
            </p>
            <div>
              <WhatsAppButton
                isGeneral
                label={t.splitBtn}
                size="lg"
                variant="emerald"
              />
            </div>
          </StaggerItem>
        </StaggerGrid>

        {/* Covered Areas — 6-Card Grid */}
        <div>
          <Reveal className="text-center max-w-2xl mx-auto mb-11">
            <div className="eyebrow-pill mb-3.5">{t.zonesEyebrow}</div>
            <h3
              className="font-display font-bold text-[#0B3B2E] leading-[1.14] mb-2.5"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.85rem)' }}
            >
              {t.zonesTitle}
            </h3>
            <p className="text-[#4E635A] text-sm sm:text-base m-0">{t.zonesSub}</p>
          </Reveal>

          <StaggerGrid
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-9"
            stagger={0.07}
          >
            {t.zones.map((z) => (
              <StaggerItem
                key={z.name}
                className={`relative luxury-card rounded-[24px] p-5 sm:p-6 flex flex-col justify-between ${
                  z.featured
                    ? 'border-[#C89D46]/65 ring-1 ring-[#C89D46]/25 mt-2 sm:mt-0'
                    : ''
                }`}
              >
                {z.featured && (
                  <div className="absolute -top-3.5 start-5 inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#B58932] text-white text-xs font-bold shadow-md">
                    <Zap size={12} className="fill-current" />
                    <span>{t.mostRequested}</span>
                  </div>
                )}

                <div>
                  <div className="flex items-start justify-between gap-3 mb-4 pt-1">
                    <span className="text-3xl leading-none" role="img" aria-label={z.name}>
                      {z.icon}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold shadow-xs ${
                        BADGE_STYLES[z.badgeTone] || BADGE_STYLES.emerald
                      }`}
                    >
                      {z.badge}
                    </span>
                  </div>

                  <h4 className="font-bold text-lg text-[#0B3B2E] leading-snug mb-1.5">
                    {z.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#4E635A] mb-5">
                    <MapPin size={13} className="text-[#C89D46] shrink-0" />
                    <span>{z.distance}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#FAF9F5] border border-[#0B3B2E]/6 px-3 py-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#16A34A] mb-1">
                      <Zap size={12} />
                      <span>{t.pickupLabel}</span>
                    </div>
                    <div className="font-extrabold text-[0.98rem] text-[#0E1B16]">
                      {z.pickup}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FAF9F5] border border-[#0B3B2E]/6 px-3 py-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#4E635A] mb-1">
                      <Clock size={12} />
                      <span>{t.deliveryLabel}</span>
                    </div>
                    <div className="font-extrabold text-[0.98rem] text-[#0E1B16]">
                      {z.delivery}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="bg-white rounded-[24px] p-4 sm:p-5 border border-[#0B3B2E]/10 shadow-md shadow-[#0B3B2E]/5">
            <form
              onSubmit={handleCheck}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <div className="relative flex-1">
                <Search
                  size={17}
                  className="text-[#4E635A] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none"
                />
                <input
                  type="text"
                  value={hotel}
                  onChange={(e) => setHotel(e.target.value)}
                  placeholder={t.checkerPlaceholder}
                  aria-label={t.checkerLabel}
                  className="w-full ps-11 pe-4 py-3.5 rounded-full bg-[#FAF9F5] border border-[#0B3B2E]/14 text-sm text-[#0E1B16] placeholder-[#4E635A]/80 focus:outline-none focus:border-[#C89D46] focus:bg-white transition"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-full bg-[#0B3B2E] hover:bg-[#125442] text-white font-semibold text-sm transition cursor-pointer shrink-0 shadow-md shadow-[#0B3B2E]/15"
              >
                {t.checkerBtn}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
