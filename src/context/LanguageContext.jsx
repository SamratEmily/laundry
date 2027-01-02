import { createContext, useContext, useEffect, useState } from 'react'

export const LanguageContext = createContext({ lang: 'en', setLang: () => {} })

export const useLang = () => useContext(LanguageContext)

function getInitialLang() {
  if (typeof window === 'undefined') return 'en'
  const params = new URLSearchParams(window.location.search)
  const urlLang = params.get('lang')
  if (urlLang === 'ar' || urlLang === 'en') return urlLang
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang)

  const setLang = (nextLang) => {
    const normalized = nextLang === 'ar' ? 'ar' : 'en'
    setLangState(normalized)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      if (normalized === 'ar') {
        url.searchParams.set('lang', 'ar')
      } else {
        url.searchParams.delete('lang')
      }
      window.history.replaceState({}, '', url.pathname + url.search + url.hash)
    }
  }

  useEffect(() => {
    const onPopState = () => setLangState(getInitialLang())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}
