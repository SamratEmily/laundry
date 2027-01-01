import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import './index.css'
import { LanguageProvider, useLang } from './context/LanguageContext'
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

function AppContent() {
  const { lang } = useLang()

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F5] text-[#0E1B16]">
        <ScrollProgressBar />
        <Header />
      <main>
        <Hero />
        <WhoWeAre />
        <WhyChooseUs />
        <ServicesGrid />
        <Pricing />
        <PromiseBento />
        <HowItWorks />
        <ServiceZones />
        <OurPriority />
        <WhyUsBanner />
        <Testimonials />
        <FaqSection />
        <ContactAndMap />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
    </MotionConfig>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App
