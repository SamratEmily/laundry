import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { ChevronDown, Globe, Menu, X, ArrowUpRight, Phone } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import WhatsAppButton, { PHONE_DISPLAY, WHATSAPP_NUMBER } from './WhatsAppButton'
import logoIcon from '../assets/afrin-logo.png'

const COPY = {
  en: {
    brand: 'Afrin Laundry',
    sub: 'MAKKAH SERVICE',
    home: 'Home',
    services: 'Services',
    pricing: 'Pricing',
    areas: 'Areas',
    location: 'Location',
    reviews: 'Reviews',
    contact: 'Contact',
    cta: 'Schedule A Pickup',
    allServices: 'All Services',
    serviceList: [
      { label: 'Dry Cleaning', href: '#services' },
      { label: 'Wash & Fold', href: '#services' },
      { label: 'Ironing & Pressing', href: '#services' },
      { label: 'Pure Ihram Care', href: '#services' },
      { label: 'Stain Removal', href: '#services' },
      { label: 'Pickup & Delivery Service', href: '#services' },
    ],
  },
  ar: {
    brand: 'مغسلة عفرين',
    sub: 'خدمة مكة الفاخرة',
    home: 'الرئيسية',
    services: 'الخدمات',
    pricing: 'الأسعار',
    areas: 'المناطق',
    location: 'موقعنا',
    reviews: 'آراء العملاء',
    contact: 'تواصل معنا',
    cta: 'احجز استلاماً',
    allServices: 'جميع الخدمات',
    serviceList: [
      { label: 'التنظيف الجاف', href: '#services' },
      { label: 'الغسيل والطي', href: '#services' },
      { label: 'الكي والضغط بالبخار', href: '#services' },
      { label: 'العناية النقية بالإحرام', href: '#services' },
      { label: 'إزالة البقع الصعبة', href: '#services' },
      { label: 'خدمة الاستلام والتوصيل', href: '#services' },
    ],
  },
}

export default function Header() {
  const { lang, setLang } = useLang()
  const t = COPY[lang] || COPY.en
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF9F5]/92 backdrop-blur-lg border-b border-[#0B3B2E]/10 shadow-sm'
          : 'bg-[#FAF9F5]/80 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="page-wrap py-2.5 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-4">
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3 no-underline shrink-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#0B3B2E] overflow-hidden shadow-md ring-1 ring-[#C89D46]/50 flex items-center justify-center">
            <img
              src={logoIcon}
              alt="Afrin Laundry"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-[1.2rem] sm:text-[1.4rem] text-[#0B3B2E] tracking-tight">
              {t.brand}
            </div>
            <div className="text-[0.6rem] sm:text-[0.65rem] font-bold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#C89D46]">
              {t.sub}
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          <a
            href="#top"
            className="text-sm font-semibold text-[#0E1B16] hover:text-[#C89D46] transition-colors no-underline"
          >
            {t.home}
          </a>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0E1B16] hover:text-[#C89D46] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              <span>{t.services}</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-[#C89D46]' : ''}`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <Motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full start-0 pt-3 w-64 z-50"
                >
                  <div className="bg-white rounded-2xl p-2 shadow-xl border border-[#0B3B2E]/10">
                    {t.serviceList.map((srv) => (
                      <a
                        key={srv.label}
                        href={srv.href}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#0E1B16] hover:bg-[#FBF5E6] hover:text-[#0B3B2E] transition-colors no-underline"
                      >
                        <span>{srv.label}</span>
                        <ArrowUpRight size={14} className="text-[#C89D46]" />
                      </a>
                    ))}
                    <div className="pt-2 mt-1 border-t border-[#0B3B2E]/8">
                      <a
                        href="#services"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#0B3B2E] hover:bg-[#125442] text-white text-xs font-bold tracking-wide uppercase transition no-underline"
                      >
                        <span>{t.allServices}</span>
                        <ArrowUpRight size={14} className="text-[#E5C170]" />
                      </a>
                    </div>
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#pricing"
            className="text-sm font-semibold text-[#0E1B16] hover:text-[#C89D46] transition-colors no-underline"
          >
            {t.pricing}
          </a>
          <a
            href="#areas"
            className="text-sm font-semibold text-[#0E1B16] hover:text-[#C89D46] transition-colors no-underline"
          >
            {t.areas}
          </a>
          <a
            href="#locations"
            className="text-sm font-semibold text-[#0E1B16] hover:text-[#C89D46] transition-colors no-underline"
          >
            {t.location}
          </a>
          <a
            href="#reviews"
            className="text-sm font-semibold text-[#0E1B16] hover:text-[#C89D46] transition-colors no-underline"
          >
            {t.reviews}
          </a>
          <a
            href="#contact"
            className="text-sm font-semibold text-[#0E1B16] hover:text-[#C89D46] transition-colors no-underline"
          >
            {t.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#0B3B2E]/12 text-[#0B3B2E] hover:border-[#C89D46] text-xs font-bold transition cursor-pointer"
            aria-label="Switch language"
          >
            <Globe size={14} className="text-[#C89D46]" />
            <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <div className="hidden sm:block">
            <WhatsAppButton
              isGeneral
              label={t.cta}
              size="sm"
              variant="gold"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-full bg-[#0B3B2E] text-[#E5C170] flex items-center justify-center cursor-pointer border-0"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#0B3B2E]/10 shadow-xl"
          >
            <div className="px-5 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: t.home, href: '#top' },
                  { label: t.services, href: '#services' },
                  { label: t.pricing, href: '#pricing' },
                  { label: t.areas, href: '#areas' },
                  { label: t.location, href: '#locations' },
                  { label: t.reviews, href: '#reviews' },
                  { label: t.contact, href: '#contact' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] text-[#0B3B2E] font-semibold text-sm no-underline hover:bg-[#FBF5E6]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-[#0B3B2E]/10 flex flex-col gap-2.5">
                <WhatsAppButton
                  isGeneral
                  label={t.cta}
                  size="md"
                  variant="gold"
                  className="w-full"
                />
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#0B3B2E]/6 text-[#0B3B2E] text-sm font-semibold no-underline"
                  dir="ltr"
                >
                  <Phone size={15} className="text-[#C89D46]" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
