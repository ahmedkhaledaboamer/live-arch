import { useEffect, useRef } from 'react'
import { lockScroll, unlockScroll } from '../../lib/smoothScroll'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import useEscapeKey from '../../hooks/useEscapeKey'

/** Full-screen image viewer. Arrow keys move, Escape closes. */
export default function Lightbox({ images, index, onClose, onChange }) {
  const open = index !== null && index !== undefined
  const closeRef = useRef(null)
  const image = open ? images[index] : null

  useEscapeKey(onClose, open)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    lockScroll()
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open, index, images.length, onChange])

  if (!open) return null

  const nav = 'focus-ring flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-bone transition-colors hover:border-gold hover:text-gold'

  return (
    <div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[70] flex flex-col bg-ink/95 animate-fade-up">
      <div className="flex items-center justify-between px-5 py-4 text-bone/70">
        <p className="text-[12px] tabular-nums tracking-[0.2em]">
          {index + 1} / {images.length}
        </p>
        <button ref={closeRef} type="button" aria-label="Close" onClick={onClose} className={nav}>
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20" onClick={onClose}>
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full animate-fade-up object-contain"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => (e.stopPropagation(), onChange((index - 1 + images.length) % images.length))}
              className={`${nav} absolute left-3 top-1/2 -translate-y-1/2 bg-ink/60 sm:left-6`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => (e.stopPropagation(), onChange((index + 1) % images.length))}
              className={`${nav} absolute right-3 top-1/2 -translate-y-1/2 bg-ink/60 sm:right-6`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
