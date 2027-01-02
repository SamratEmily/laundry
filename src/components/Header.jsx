import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { ChevronDown, Globe, Menu, X, ArrowUpRight, Phone, Download, Share } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { usePwaInstall } from '../hooks/usePwaInstall'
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
    installApp: 'Install App',
    installModalTitle: 'Install Afrin Laundry App',
    installIosStep: 'Tap the Share button in Safari, then choose "Add to Home Screen".',
    installOtherStep: 'Click the install icon in your browser address bar, or open the browser menu and select "Install Afrin Laundry".',
    close: 'Got it',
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
    installApp: 'تثبيت التطبيق',
    installModalTitle: 'تثبيت تطبيق مغسلة عفرين',
    installIosStep: 'اضغط على زر المشاركة في متصفح سفاري ثم اختر «إضافة إلى الشاشة الرئيسية».',
    installOtherStep: 'اضغط على أيقونة التثبيت في شريط العنوان أو افتح قائمة المتصفح واختر «تثبيت التطبيق».',
    close: 'حسناً',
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
  const [installGuideOpen, setInstallGuideOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef(null)
  const { installed, isIos, promptInstall } = usePwaInstall()

  const handleInstallClick = async () => {
    const res = await promptInstall()
    if (!res.supported) {
      setInstallGuideOpen(true)
    }
  }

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
              alt="Afrin Laundry Makkah Logo"
              width="44"
              height="44"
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

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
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
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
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

        <div className="flex items-center gap-2 sm:gap-2.5">
          {!installed && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FBF5E6] border border-[#C89D46]/45 text-[#0B3B2E] hover:bg-[#C89D46] hover:text-[#07241C] text-xs font-bold transition cursor-pointer"
              aria-label={t.installApp}
            >
              <Download size={13} />
              <span>{t.installApp}</span>
            </button>
          )}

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
            aria-expanded={mobileOpen}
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
                {!installed && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      handleInstallClick()
                    }}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#FBF5E6] border border-[#C89D46]/50 text-[#0B3B2E] text-sm font-bold cursor-pointer"
                  >
                    <Download size={15} className="text-[#C89D46]" />
                    <span>{t.installApp}</span>
                  </button>
                )}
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

      {/* Install Guide Modal (for Safari / browsers without native prompt) */}
      <AnimatePresence>
        {installGuideOpen && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInstallGuideOpen(false)}
            className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-xs flex items-center justify-center p-5"
          >
            <Motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[26px] p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-[#0B3B2E]/12 text-center"
            >
              <img
                src={logoIcon}
                alt="Afrin Laundry"
                className="w-16 h-16 rounded-2xl mx-auto mb-4 shadow-md ring-2 ring-[#C89D46]/45"
              />
              <h3 className="font-display font-bold text-2xl text-[#0B3B2E] mb-2">
                {t.installModalTitle}
              </h3>
              <p className="text-[#4E635A] text-sm leading-relaxed mb-6 flex items-center justify-center gap-1.5">
                {isIos && <Share size={15} className="text-[#C89D46] shrink-0" />}
                <span>{isIos ? t.installIosStep : t.installOtherStep}</span>
              </p>
              <button
                type="button"
                onClick={() => setInstallGuideOpen(false)}
                className="w-full py-2.5 px-5 rounded-full bg-[#0B3B2E] hover:bg-[#125442] text-white font-semibold text-sm cursor-pointer border-0 transition"
              >
                {t.close}
              </button>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
