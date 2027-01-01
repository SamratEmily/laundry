import { useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'
import afrinLogo from '../assets/afrin-logo.png'

const NAV_ITEMS = {
  en: [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Packages', href: '#pricing' },
    { label: 'Areas', href: '#areas' },
    { label: 'Contact', href: '#contact' },
  ],
  ar: [
    { label: 'الرئيسية', href: '#top' },
    { label: 'من نحن', href: '#about' },
    { label: 'الخدمات', href: '#services' },
    { label: 'الباقات', href: '#pricing' },
    { label: 'المناطق', href: '#areas' },
    { label: 'تواصل معنا', href: '#contact' },
  ],
}

export default function Header() {
  const { lang, setLang } = useLang()
  const [mobileOpen, setMobileOpen] = useState(false)
  const links = NAV_ITEMS[lang] || NAV_ITEMS.en

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F5]/90 backdrop-blur-xl border-b border-[#0B3B2E]/10 shadow-[0_2px_14px_rgba(11,59,46,0.06)]">
      <div className="page-wrap h-[74px] flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 no-underline shrink-0">
          <img
            src={afrinLogo}
            alt="Afrin Laundry Makkah"
            className="w-11 h-11 rounded-xl object-contain bg-white p-1 shadow-xs ring-1 ring-[#0B3B2E]/10"
          />
          <div className="leading-tight">
            <div className="font-display font-bold text-lg sm:text-xl text-[#0B3B2E] tracking-tight">
              Afrin Laundry
            </div>
            <div className="text-[0.65rem] font-extrabold tracking-[0.2em] uppercase text-[#C89D46]">
              {lang === 'ar' ? 'مكة المكرمة • 24/7' : 'MAKKAH • 24/7'}
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#4E635A] hover:text-[#0B3B2E] text-sm font-semibold transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F2EFE7] hover:bg-[#FBF5E6] text-[#0B3B2E] border border-[#C89D46]/25 text-xs font-bold transition cursor-pointer"
            aria-label="Switch language"
          >
            <Globe size={14} className="text-[#C89D46]" />
            <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <WhatsAppButton
            isGeneral
            label={lang === 'ar' ? 'احجز الآن' : 'Book Pickup'}
            size="sm"
            variant="emerald"
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-[#0B3B2E] hover:bg-[#F2EFE7] transition cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF9F5] border-t border-[#0B3B2E]/10 px-5 py-4 space-y-2 shadow-xl">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-[#0E1B16] hover:text-[#C89D46] font-semibold text-sm border-b border-[#0B3B2E]/8 last:border-0 no-underline"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <WhatsAppButton
              isGeneral
              label={lang === 'ar' ? 'احجز الاستلام الآن' : 'Book Free Pickup'}
              size="md"
              variant="emerald"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  )
}
