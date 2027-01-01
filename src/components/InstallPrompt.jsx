import { useState, useEffect } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Download, X, Share } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { usePwaInstall } from '../hooks/usePwaInstall'
import logoIcon from '../assets/afrin-logo.png'

const DISMISS_KEY = 'afrin_pwa_install_dismissed_v1'

const COPY = {
  en: {
    title: 'Install Afrin Laundry',
    sub: '1-tap 24/7 Makkah pickup & offline access',
    btn: 'Install',
    iosSub: 'Tap Share, then "Add to Home Screen"',
  },
  ar: {
    title: 'ثبّت تطبيق مغسلة عفرين',
    sub: 'حجز سريع 24/7 في مكة ووصول بدون إنترنت',
    btn: 'تثبيت',
    iosSub: 'اضغط على مشاركة ثم «إضافة إلى الشاشة الرئيسية»',
  },
}

export default function InstallPrompt() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en
  const { canPromptNatively, installed, isIos, promptInstall } = usePwaInstall()
  const [showIosHint, setShowIosHint] = useState(false)
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (dismissed || installed || !isIos || canPromptNatively) return
    const timer = setTimeout(() => setShowIosHint(true), 4000)
    return () => clearTimeout(timer)
  }, [dismissed, installed, isIos, canPromptNatively])

  const handleDismiss = () => {
    setDismissed(true)
    setShowIosHint(false)
    try {
      localStorage.setItem(DISMISS_KEY, '1')
    } catch {
      // ignore storage errors
    }
  }

  const handleInstall = async () => {
    const res = await promptInstall()
    if (res.outcome === 'accepted') {
      setDismissed(true)
    }
  }

  const visible = !dismissed && !installed && (canPromptNatively || showIosHint)

  return (
    <AnimatePresence>
      {visible && (
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 start-4 end-20 sm:end-auto sm:max-w-sm z-50"
        >
          <div className="bg-[#0B3B2E] text-white rounded-2xl p-3.5 shadow-2xl border border-[#C89D46]/45 flex items-center gap-3 backdrop-blur-md">
            <img
              src={logoIcon}
              alt="Afrin Laundry"
              className="w-11 h-11 rounded-xl object-cover shrink-0 ring-1 ring-[#E5C170]/50"
            />

            <div className="min-w-0 flex-1">
              <div className="font-bold text-sm text-white leading-tight truncate">
                {t.title}
              </div>
              <div className="text-[0.72rem] text-white/75 leading-snug mt-0.5 flex items-center gap-1">
                {showIosHint && !canPromptNatively && (
                  <Share size={12} className="text-[#E5C170] shrink-0" />
                )}
                <span>{canPromptNatively ? t.sub : t.iosSub}</span>
              </div>
            </div>

            {canPromptNatively && (
              <button
                type="button"
                onClick={handleInstall}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#C89D46] hover:bg-[#B88D38] text-[#07241C] font-bold text-xs cursor-pointer border-0 shrink-0 transition"
              >
                <Download size={13} />
                <span>{t.btn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss install prompt"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/80 flex items-center justify-center cursor-pointer border-0 shrink-0 transition"
            >
              <X size={14} />
            </button>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  )
}
