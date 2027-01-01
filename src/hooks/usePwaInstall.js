import { useState, useEffect } from 'react'

export function isStandaloneMode() {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  )
}

export function isIosDevice() {
  if (typeof window === 'undefined') return false
  return /iPad|iPhone|iPod/.test(window.navigator.userAgent)
}

let sharedDeferredPrompt = null
const listeners = new Set()

function notifyListeners() {
  listeners.forEach((fn) => fn(sharedDeferredPrompt))
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    sharedDeferredPrompt = e
    notifyListeners()
  })
  window.addEventListener('appinstalled', () => {
    sharedDeferredPrompt = null
    notifyListeners()
  })
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(sharedDeferredPrompt)
  const [installed, setInstalled] = useState(() => isStandaloneMode())

  useEffect(() => {
    const onUpdate = (prompt) => {
      setDeferredPrompt(prompt)
      if (!prompt && isStandaloneMode()) {
        setInstalled(true)
      }
    }
    const onInstalled = () => setInstalled(true)

    listeners.add(onUpdate)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      listeners.delete(onUpdate)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const promptInstall = async () => {
    if (!deferredPrompt) return { supported: false, outcome: null }
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      sharedDeferredPrompt = null
      notifyListeners()
      setInstalled(true)
    }
    return { supported: true, outcome }
  }

  return {
    canPromptNatively: Boolean(deferredPrompt),
    installed,
    isIos: isIosDevice(),
    promptInstall,
  }
}
