import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react'
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from './WhatsAppButton'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'
import { useLang } from '../context/LanguageContext'
import signageImg from '../assets/afrin-laundry-signage.jpg'
import qrCodeImg from '../assets/afrin-whatsapp-qr.png'

const AFRIN_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d928.6829388751847!2d39.81296526959757!3d21.40046424741113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c21b005b754d43%3A0xea78a8cd98d5bef5!2sAFRIN%20LAUNDRY!5e0!3m2!1sen!2sbd!4v1776264987350!5m2!1sen!2sbd'

const AFRIN_MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=21.4004642,39.8129653'

const COPY = {
  en: {
    eyebrow: 'Find Us in Makkah',
    title: 'Our Locations',
    badge: 'Main Store',
    storeName: 'Afrin Laundry',
    city: 'Makkah Al-Mukarramah',
    address: 'Ibrahim Al Khalil Road, Jarham, Makkah, Saudi Arabia',
    hours: 'Open 24 Hours • 7 Days a Week',
    directions: 'Get Directions',
    scanLabel: 'Scan for WhatsApp',
  },
  ar: {
    eyebrow: 'موقعنا في مكة',
    title: 'مواقعنا',
    badge: 'الفرع الرئيسي',
    storeName: 'مغسلة عفرين',
    city: 'مكة المكرمة',
    address: 'طريق إبراهيم الخليل، جرهم، مكة المكرمة، المملكة العربية السعودية',
    hours: 'مفتوح 24 ساعة • طوال أيام الأسبوع',
    directions: 'احصل على الاتجاهات',
    scanLabel: 'امسح للواتساب',
  },
}

export default function ContactAndMap() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="locations" className="py-14 md:py-20">
      <div className="page-wrap">
        <Reveal className="mb-10">
          <div className="eyebrow-pill mb-3.5">{t.eyebrow}</div>
          <h2
            className="font-display font-bold text-[#0B3B2E] leading-tight m-0"
            style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3rem)' }}
          >
            {t.title}
          </h2>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" stagger={0.1}>
          <StaggerItem className="lg:col-span-5 emerald-gradient text-white rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-[#0B3B2E]/20 ring-1 ring-[#C89D46]/25">
            <div>
              <div className="rounded-2xl overflow-hidden mb-6 aspect-[16/9] border border-[#E5C170]/25 shadow-md bg-[#072A20]">
                <img
                  src={signageImg}
                  alt="Afrin Laundry Makkah Storefront Sign"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="eyebrow-pill-dark mb-4">{t.badge}</div>
              <h3 className="font-display font-bold text-3xl text-white mb-1.5">
                {t.storeName}
              </h3>
              <p className="text-[#E5C170] font-semibold text-sm mb-7">{t.city}</p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3 text-sm text-white/85">
                  <MapPin size={18} className="text-[#E5C170] shrink-0 mt-0.5" />
                  <span>{t.address}</span>
                </div>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="flex items-center gap-3 text-sm text-white/90 hover:text-[#E5C170] transition no-underline"
                >
                  <Phone size={17} className="text-[#E5C170] shrink-0" />
                  <span dir="ltr" className="font-semibold">
                    {PHONE_DISPLAY}
                  </span>
                </a>

                <div className="flex items-center gap-3 text-sm text-white/85">
                  <Clock size={17} className="text-[#E5C170] shrink-0" />
                  <span>{t.hours}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/12">
              <a
                href={AFRIN_MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 bg-[#C89D46] hover:bg-[#B88D38] text-[#07241C] font-semibold text-sm py-2.5 ps-5 pe-2.5 rounded-full shadow-md transition no-underline"
              >
                <span>{t.directions}</span>
                <span className="w-8 h-8 rounded-full bg-[#0B3B2E] text-[#E5C170] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={15} />
                </span>
              </a>

              <div className="flex items-center gap-2.5 bg-white/10 border border-[#E5C170]/25 rounded-2xl p-2 pe-3.5">
                <div className="bg-white p-1 rounded-lg shrink-0">
                  <img
                    src={qrCodeImg}
                    alt="WhatsApp QR Code"
                    className="w-12 h-12 object-contain block"
                  />
                </div>
                <span className="text-[0.72rem] font-bold text-[#E5C170] leading-tight max-w-[78px]">
                  {t.scanLabel}
                </span>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="lg:col-span-7 rounded-[28px] overflow-hidden border border-[#0B3B2E]/12 shadow-lg min-h-[340px] bg-[#E9F3EE]">
            <iframe
              src={AFRIN_MAP_EMBED}
              className="w-full h-full min-h-[340px] block"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Afrin Laundry Location Map"
            />
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  )
}
