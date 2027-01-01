import { useState } from 'react'
import { MapPin, Building2, Clock, CheckCircle2, Search } from 'lucide-react'
import WhatsAppButton, { buildWhatsAppHref, OWNER_NAME } from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'

const COPY = {
  en: {
    eyebrow: 'Makkah Coverage',
    title: 'We serve every corner of Makkah',
    lead: 'Whether you stay in a luxury hotel near Masjid Al-Haram or a quiet residential district, our express team is ready.',
    btnPickup: 'Book Pickup',
    zones: [
      {
        title: 'The Haram & Clock Tower District',
        sub: 'Immediate priority coverage around Masjid Al-Haram',
        places: [
          { name: 'Clock Tower Hotels', time: '5–10 min' },
          { name: 'Al Safwah Towers', time: '5–10 min' },
          { name: 'Hilton Makkah', time: '8–12 min' },
        ],
      },
      {
        title: 'Jabal Omar & Premium Suites',
        sub: 'Fast doorstep collection across Jabal Omar & Aziziyah',
        places: [
          { name: 'Jabal Omar Towers', time: '10–15 min' },
          { name: 'Swissotel Makkah', time: '10–15 min' },
          { name: 'Aziziyah District', time: '12–18 min' },
        ],
      },
      {
        title: 'Kudai, Misfalah & Visitor Zones',
        sub: 'Quick response for pilgrim hotels & apartments',
        places: [
          { name: 'Kudai Area Hotels', time: '15–20 min' },
          { name: 'Misfalah District', time: '15–20 min' },
        ],
      },
      {
        title: 'Hotel District & Luxury Stays',
        sub: 'Direct lobby & room-door service for every guest',
        places: [
          { name: 'Hilton Suites Makkah', time: '10–20 min' },
          { name: 'Nearby Hotels & Residences', time: '15–25 min' },
        ],
      },
      {
        title: 'Residential Makkah & Suburbs',
        sub: 'Reliable free pickup across residential neighborhoods',
        places: [
          { name: 'Maabda Area', time: '15–25 min' },
          { name: 'Al Rusaifah & Al Awali', time: '20–30 min' },
        ],
      },
    ],
    checkTitle: "Can't find your hotel? Get instant confirmation",
    checkSub: 'Enter your hotel or neighborhood and get a confirmed pickup time within 2 minutes.',
    checkPlaceholder: 'Enter your hotel name or location...',
    checkBtn: 'Check My Pickup Time — Free',
    trustItems: ['2-min response', 'Free consultation', 'Always open 24/7'],
  },
  ar: {
    eyebrow: 'نطاق التغطية في مكة',
    title: 'نخدم كل ركن في مكة المكرمة',
    lead: 'سواء كنت تقيم في فندق فاخر بالقرب من الحرم أو في حي سكني هادئ، فريقنا السريع جاهز لخدمتك.',
    btnPickup: 'احجز الاستلام',
    zones: [
      {
        title: 'منطقة الحرم وبرج الساعة',
        sub: 'تغطية فورية بأولوية قصوى حول المسجد الحرام',
        places: [
          { name: 'فنادق برج الساعة', time: '5–10 د' },
          { name: 'أبراج الصفوة', time: '5–10 د' },
          { name: 'هيلتون مكة', time: '8–12 د' },
        ],
      },
      {
        title: 'جبل عمر والأجنحة الفاخرة',
        sub: 'استلام سريع من الفنادق في جبل عمر والعزيزية',
        places: [
          { name: 'أبراج جبل عمر', time: '10–15 د' },
          { name: 'سويس أوتيل مكة', time: '10–15 د' },
          { name: 'حي العزيزية', time: '12–18 د' },
        ],
      },
      {
        title: 'كدي والمسفلة ومناطق الزوار',
        sub: 'استجابة سريعة لفنادق وشقق المعتمرين والحجاج',
        places: [
          { name: 'فنادق منطقة كدي', time: '15–20 د' },
          { name: 'حي المسفلة', time: '15–20 د' },
        ],
      },
      {
        title: 'منطقة الفنادق والإقامات الفاخرة',
        sub: 'خدمة مباشرة للوبي أو باب الغرفة لكل ضيف',
        places: [
          { name: 'أجنحة هيلتون مكة', time: '10–20 د' },
          { name: 'الفنادق والمساكن المجاورة', time: '15–25 د' },
        ],
      },
      {
        title: 'الأحياء السكنية وضواحي مكة',
        sub: 'استلام مجاني وموثوق في جميع الأحياء السكنية',
        places: [
          { name: 'منطقة المعابدة', time: '15–25 د' },
          { name: 'الرصيفة والعوالي', time: '20–30 د' },
        ],
      },
    ],
    checkTitle: 'لا تجد فندقك؟ احصل على تأكيد فوري',
    checkSub: 'أدخل اسم فندقك أو حيك وسنؤكد لك موعد الاستلام خلال دقيقتين.',
    checkPlaceholder: 'أدخل اسم فندقك أو موقعك...',
    checkBtn: 'تحقق من وقت الاستلام — مجاناً',
    trustItems: ['رد خلال دقيقتين', 'استشارة مجانية', 'مفتوح 24/7'],
  },
}

export default function ServiceZones() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en
  const [hotelInput, setHotelInput] = useState('')

  const handleCheckSubmit = (e) => {
    e.preventDefault()
    const loc = hotelInput.trim()
    const msg = loc
      ? `Assalamu alaikum ${OWNER_NAME}, can you confirm laundry pickup time for my location: ${loc}?`
      : `Assalamu alaikum ${OWNER_NAME}, can you confirm laundry pickup time for my hotel in Makkah?`
    window.open(buildWhatsAppHref(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="areas" className="bg-[#F0F4F1] border-y border-[#0B241A]/6">
      <div className="section-shell">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">
            <MapPin size={13} />
            {t.eyebrow}
          </span>
          <h2 className="section-title mb-3">{t.title}</h2>
          <p className="section-lead mx-auto">{t.lead}</p>
        </div>

        {/* Zone Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {t.zones.map((zone) => (
            <div
              key={zone.title}
              className="modern-card rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F5EC] text-[#114232] flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 size={19} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#0D1F17] leading-snug">
                      {zone.title}
                    </h3>
                    <p className="text-[#6B7E74] text-xs mt-1 leading-relaxed">
                      {zone.sub}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6 list-none p-0 m-0">
                  {zone.places.map((place) => (
                    <li
                      key={place.name}
                      className="bg-[#F8FAF8] border border-[#0B241A]/5 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-sm"
                    >
                      <span className="font-medium text-[#0D1F17]">{place.name}</span>
                      <span className="inline-flex items-center gap-1 bg-[#E8F5EC] text-[#114232] text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                        <Clock size={11} />
                        {place.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <WhatsAppButton
                customMessage={`Assalamu alaikum ${OWNER_NAME}, I need laundry pickup from ${zone.title}.`}
                label={t.btnPickup}
                size="sm"
                variant="tint"
                className="w-full"
              />
            </div>
          ))}
        </div>

        {/* Instant Hotel Confirmation Card (#check) */}
        <div
          id="check"
          className="max-w-[680px] mx-auto bg-white rounded-3xl p-7 sm:p-9 border border-[#16A34A]/25 shadow-[0_12px_36px_-14px_rgba(11,36,26,0.12)] text-center"
        >
          <h3 className="font-display font-bold text-2xl text-[#0B241A] mb-2">
            {t.checkTitle}
          </h3>
          <p className="text-[#4A5D54] text-sm mb-6 max-w-md mx-auto">
            {t.checkSub}
          </p>

          <form onSubmit={handleCheckSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[#6B7E74] pointer-events-none"
              />
              <input
                type="text"
                value={hotelInput}
                onChange={(e) => setHotelInput(e.target.value)}
                placeholder={t.checkPlaceholder}
                className="w-full ps-10 pe-4 py-3.5 rounded-xl border border-[#0B241A]/15 bg-[#F8FAF8] text-[#0D1F17] placeholder-[#6B7E74] text-sm focus:outline-none focus:border-[#16A34A] focus:bg-white transition"
              />
            </div>
            <button
              type="submit"
              className="bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3.5 px-6 rounded-xl text-sm whitespace-nowrap transition shadow-[0_6px_18px_-4px_rgba(22,163,74,0.45)] cursor-pointer"
            >
              {t.checkBtn}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-5 text-xs font-semibold text-[#4A5D54]">
            {t.trustItems.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#16A34A]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
