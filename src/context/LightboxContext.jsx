import { createContext, useContext, useEffect, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { X } from 'lucide-react'

const LightboxContext = createContext({ openLightbox: () => {}, closeLightbox: () => {} })

export const useLightbox = () => useContext(LightboxContext)

export function LightboxProvider({ children }) {
  const [media, setMedia] = useState(null)

  const openLightbox = (item) => setMedia(item)
  const closeLightbox = () => setMedia(null)

  useEffect(() => {
    if (!media) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [media])

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}

      <AnimatePresence>
        {media && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={media.title || media.alt || 'Media preview'}
            className="fixed inset-0 z-[90] bg-[#04140F]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close preview"
              className="fixed top-4 end-4 sm:top-6 sm:end-6 z-[95] w-11 h-11 rounded-full bg-white/15 hover:bg-[#C89D46] text-white hover:text-[#07241C] border border-white/25 flex items-center justify-center transition cursor-pointer backdrop-blur-md"
            >
              <X size={20} strokeWidth={2.4} />
            </button>

            <Motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              {media.type === 'video' ? (
                <div className="relative w-full max-w-[360px] sm:max-w-[400px] max-h-[82vh] aspect-[9/16] rounded-[24px] overflow-hidden bg-black ring-2 ring-[#E5C170]/50 shadow-2xl">
                  <video
                    src={media.src}
                    poster={media.poster}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                </div>
              ) : (
                <img
                  src={media.src}
                  alt={media.alt || media.title || 'Preview'}
                  className="max-w-full max-h-[82vh] w-auto h-auto rounded-2xl sm:rounded-3xl object-contain shadow-2xl ring-1 ring-[#E5C170]/35 bg-[#07241C]"
                />
              )}

              {(media.title || media.alt) && (
                <div className="mt-4 px-5 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-white/95 text-xs sm:text-sm font-medium text-center max-w-xl">
                  {media.title || media.alt}
                </div>
              )}
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}
