import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import './index.css'
import { LanguageProvider, useLang } from './context/LanguageContext'
import { LightboxProvider } from './context/LightboxContext'
import { ScrollProgressBar } from './components/MotionPrimitives'
import Header from './components/Header'
import Hero from './components/Hero'
import WhoWeAre from './components/WhoWeAre'
import WhyChooseUs from './components/WhyChooseUs'
import ServicesGrid from './components/ServicesGrid'
import Pricing from './components/Pricing'
import PromiseBento from './components/PromiseBento'
import HowItWorks from './components/HowItWorks'
import ServiceZones from './components/ServiceZones'
import OurPriority from './components/OurPriority'
import WhyUsBanner from './components/WhyUsBanner'
import Testimonials from './components/Testimonials'
import FaqSection from './components/FaqSection'
import ContactAndMap from './components/ContactAndMap'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import InstallPrompt from './components/InstallPrompt'

const SEO_META = {
  en: {
    title: 'Afrin Laundry Makkah — 24/7 Express Hotel Laundry & Free 15-Min Pickup',
    description:
      "Afrin Laundry is Makkah's 24/7 express laundry service near Masjid Al-Haram. Free 15-minute hotel pickup across Clock Tower, Jabal Omar, Ajyad, Misfalah & Aziziyah. Separate hygienic washing, fragrance-free Ihram care, dry cleaning & steam pressing from 12 SAR/kg.",
    ogTitle: 'Afrin Laundry Makkah — 24/7 Express Hotel Laundry & Free 15-Min Pickup',
    ogDescription:
      'Separate hygienic washing, 100% fragrance-free Ihram care, dry cleaning, and free 15-minute hotel pickup across Clock Tower, Jabal Omar, Ajyad & all Makkah zones.',
    locale: 'en_US',
    canonical: 'https://afrinlaundry.com/',
  },
  ar: {
    title: 'مغسلة عفرين مكة — خدمة غسيل ملابس فندقية 24/7 واستلام مجاني خلال 15 دقيقة',
    description:
      'مغسلة عفرين في مكة المكرمة بالقرب من المسجد الحرام: استلام وتوصيل مجاني للفنادق خلال 15 دقيقة في برج الساعة وجبل عمر وأجياد والمسفلة والعزيزية. غسيل منفصل وصحي وعناية خالية من العطور بالإحرام وكي بالبخار ابتداءً من 12 ريال/كغ.',
    ogTitle: 'مغسلة عفرين مكة — غسيل ملابس فندقي سريع 24/7 واستلام مجاني',
    ogDescription:
      'غسيل منفصل وصحي، عناية خالية من العطور بالإحرام، تنظيف جاف وكي بالبخار، واستلام مجاني من فندقك في مكة خلال 15 دقيقة.',
    locale: 'ar_SA',
    canonical: 'https://afrinlaundry.com/?lang=ar',
  },
}

function setMetaTag(selector, attr, value) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

function AppContent() {
  const { lang } = useLang()

  useEffect(() => {
    const meta = SEO_META[lang] || SEO_META.en
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.title = meta.title
    setMetaTag('meta[name="description"]', 'content', meta.description)
    setMetaTag('meta[property="og:title"]', 'content', meta.ogTitle)
    setMetaTag('meta[property="og:description"]', 'content', meta.ogDescription)
    setMetaTag('meta[property="og:locale"]', 'content', meta.locale)
    setMetaTag('meta[property="og:url"]', 'content', meta.canonical)
    setMetaTag('meta[name="twitter:title"]', 'content', meta.ogTitle)
    setMetaTag('meta[name="twitter:description"]', 'content', meta.ogDescription)
    setMetaTag('link[rel="canonical"]', 'href', meta.canonical)
  }, [lang])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F5] text-[#0E1B16]">
        <ScrollProgressBar />
        <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <Pricing />
        <ServiceZones />
        <HowItWorks />
        <ContactAndMap />
        <PromiseBento />
        <WhoWeAre />
        <WhyChooseUs />
        <WhyUsBanner />
        <OurPriority />
        <Testimonials />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <InstallPrompt />
    </div>
    </MotionConfig>
  )
}

function App() {
  return (
    <LanguageProvider>
      <LightboxProvider>
        <AppContent />
      </LightboxProvider>
    </LanguageProvider>
  )
}

export default App
