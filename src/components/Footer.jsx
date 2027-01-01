import { MapPin, Phone, Clock } from 'lucide-react'
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'
import afrinLogo from '../assets/afrin-logo.png'

const COPY = {
  en: {
    brand: 'Afrin Laundry',
    blurb:
      'Hospitality-grade laundry and fragrance-free Ihram care for pilgrims and residents across Makkah Al-Mukarramah. Free 15-minute hotel pickup, 24/7.',
    quickLinksTitle: 'Quick Links',
    quickLinks: [
      { label: 'Home', href: '#top' },
      { label: 'About Us', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Packages', href: '#pricing' },
      { label: 'Service Areas', href: '#areas' },
    ],
    servicesTitle: 'Our Services',
    services: [
      'Regular Wash & Fold',
      'Dry Cleaning & Pressing',
      'Fragrance-Free Ihram Care',
      'Steam Ironing',
      '60-Min Super Express',
    ],
    contactTitle: 'Contact Us',
    address: 'Al Haram, Makkah 24236, Saudi Arabia',
    hours: 'Open 24/7 — Every Day',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
  },
  ar: {
    brand: 'مغسلة عفرين',
    blurb:
      'خدمة غسيل فندقية وعناية بالإحرام خالية من العطور للحجاج والمعتمرين وسكان مكة المكرمة. استلام مجاني خلال 15 دقيقة على مدار الساعة.',
    quickLinksTitle: 'روابط سريعة',
    quickLinks: [
      { label: 'الرئيسية', href: '#top' },
      { label: 'من نحن', href: '#about' },
      { label: 'الخدمات', href: '#services' },
      { label: 'الباقات', href: '#pricing' },
      { label: 'مناطق التغطية', href: '#areas' },
    ],
    servicesTitle: 'خدماتنا',
    services: [
      'غسيل وطي عادي',
      'تنظيف جاف وكي',
      'عناية بالإحرام بلا عطور',
      'كي بالبخار',
      'سوبر إكسبريس 60 دقيقة',
    ],
    contactTitle: 'تواصل معنا',
    address: 'الحرم، مكة المكرمة 24236، المملكة العربية السعودية',
    hours: 'مفتوح 24/7 — كل يوم',
    rights: 'جميع الحقوق محفوظة.',
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
  },
}

export default function Footer() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <footer className="bg-[#07241C] text-white border-t border-white/10">
      <div className="page-wrap pt-14 pb-24 sm:pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={afrinLogo}
                alt="Afrin Laundry Makkah"
                className="w-11 h-11 rounded-xl object-contain bg-white p-1"
              />
              <div>
                <div className="font-display font-bold text-xl text-white leading-tight">
                  {t.brand}
                </div>
                <div className="text-[0.65rem] font-extrabold tracking-[0.2em] uppercase text-[#E5C170]">
                  MAKKAH AL-MUKARRAMAH
                </div>
              </div>
            </div>
            <p className="text-white/65 text-sm leading-relaxed m-0">
              {t.blurb}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#E5C170] mb-4">
              {t.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {t.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#E5C170] mb-4">
              {t.servicesTitle}
            </h3>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {t.services.map((srv) => (
                <li key={srv} className="text-white/70 text-sm">
                  {srv}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#E5C170] mb-4">
              {t.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#E5C170] shrink-0 mt-0.5" />
                <span>{t.address}</span>
              </div>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="flex items-center gap-2.5 text-white/85 hover:text-white no-underline transition"
              >
                <Phone size={16} className="text-[#4ADE80] shrink-0" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
              <div className="flex items-center gap-2.5 text-[#4ADE80] font-semibold">
                <Clock size={16} className="shrink-0" />
                <span>{t.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p className="m-0">
            © {new Date().getFullYear()} {t.brand}. {t.rights}
          </p>
          <div className="flex items-center gap-4">
            <a href="#top" className="text-white/55 hover:text-white no-underline transition">
              {t.privacy}
            </a>
            <span>·</span>
            <a href="#top" className="text-white/55 hover:text-white no-underline transition">
              {t.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
