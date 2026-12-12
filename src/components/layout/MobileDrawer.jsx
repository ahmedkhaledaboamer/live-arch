import { useEffect, useRef, useState } from 'react'
import { lockScroll, unlockScroll } from '../../lib/smoothScroll'
import { ChevronDown, Phone, X } from 'lucide-react'
import { megaMenus, navCta, navLinks } from '../../data/navigation'
import { site } from '../../data/site'
import Button from '../ui/Button'
import SmartLink from '../ui/SmartLink'

/** Slide-in menu for small screens. Escape and route changes are handled by the Navbar. */
export default function MobileDrawer({ open, onClose }) {
  const [expanded, setExpanded] = useState(null)
  const closeButton = useRef(null)
  const [phone] = site.phones

  // Lock page scroll and move focus into the drawer while it is open.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    lockScroll()
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = previous
      unlockScroll()
    }
  }, [open])

  return (
    <div className={`fixed inset-0 z-[60] transition-[visibility] duration-300 lg:hidden ${open ? 'visible' : 'invisible'}`}>
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <div
        id="mobile-drawer"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-ink px-6 pb-8 transition-transform duration-300 ease-lux ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-nav shrink-0 items-center justify-between">
          <img src={site.logo.src} alt={site.logo.alt} className="h-11 w-auto object-contain" />
          <button
            ref={closeButton}
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="focus-ring flex h-11 w-11 items-center justify-center text-bone"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <ul className="mt-6 border-t border-white/10">
          <li className="border-b border-white/10">
            <SmartLink href="/" onClick={onClose} className="block py-4 font-serif text-2xl text-bone">
              Home
            </SmartLink>
          </li>
          {navLinks.map((link) => (
            <li key={link.label} className="border-b border-white/10">
              {link.menu ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded === link.menu}
                    onClick={() => setExpanded((v) => (v === link.menu ? null : link.menu))}
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl text-bone"
                  >
                    {link.label}
                    <ChevronDown
                      aria-hidden
                      className={`h-5 w-5 text-gold transition-transform duration-200 ${expanded === link.menu ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expanded === link.menu && (
                    <div className="space-y-6 pb-6">
                      {megaMenus[link.menu].columns.map((column) => (
                        <div key={column.title}>
                          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
                            {column.href ? (
                              <SmartLink href={column.href} onClick={onClose}>
                                {column.title} →
                              </SmartLink>
                            ) : (
                              column.title
                            )}
                          </p>
                          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                            {column.items.map((item) => (
                              <li key={item.href}>
                                <SmartLink href={item.href} onClick={onClose} className="text-[14px] text-bone/70">
                                  {item.label}
                                </SmartLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <SmartLink href={link.href} onClick={onClose} className="block py-4 font-serif text-2xl text-bone">
                  {link.label}
                </SmartLink>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-4 pt-10">
          <a href={phone.href} className="flex items-center gap-3 text-bone/80">
            <Phone className="h-4 w-4 text-gold" aria-hidden /> {phone.label}
          </a>
          <Button href={navCta.href} onClick={onClose} className="w-full">
            {navCta.label}
          </Button>
        </div>
      </div>
    </div>
  )
}
