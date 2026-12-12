import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react'
import { megaMenus, navCta, navLinks } from '../../data/navigation'
import { site } from '../../data/site'
import useEscapeKey from '../../hooks/useEscapeKey'
import useNavScroll from '../../hooks/useNavScroll'
import SmartLink from '../ui/SmartLink'
import MegaMenu from './MegaMenu'
import MobileDrawer from './MobileDrawer'

// Links get a gold underline that draws in from the left on hover and stays on the current page.
const linkClass =
  "relative whitespace-nowrap py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 hover:text-bone focus-visible:text-gold focus-visible:outline-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-lux after:content-[''] hover:after:origin-left hover:after:scale-x-100"
const activeClass = 'text-bone after:scale-x-100'

/** Transparent over the page hero, dark glass once the page scrolls or a menu opens. */
export default function Navbar() {
  const { scrolled, hidden } = useNavScroll()
  const { pathname } = useLocation()
  const [openMenu, setOpenMenu] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeTimer = useRef()
  const [phone] = site.phones

  useEscapeKey(() => {
    setOpenMenu(null)
    setDrawerOpen(false)
  }, Boolean(openMenu) || drawerOpen)

  // Close everything after navigating.
  useEffect(() => {
    setOpenMenu(null)
    setDrawerOpen(false)
  }, [pathname])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // A short delay lets the pointer travel from the link down into the menu.
  const open = (id) => {
    window.clearTimeout(closeTimer.current)
    setOpenMenu(id)
  }
  const close = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140)
  }

  const isActive = (link) =>
    link.href ? pathname.startsWith(link.href) : megaMenus[link.menu].columns.some((c) => c.items.some((i) => i.href === pathname) || c.href === pathname)

  const solid = scrolled || openMenu
  const tucked = hidden && !openMenu && !drawerOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 animate-nav-in transition-[transform,background-color,box-shadow,backdrop-filter] duration-500 ease-lux ${
          tucked ? '-translate-y-full' : 'translate-y-0'
        } ${solid ? 'bg-ink/75 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150' : 'bg-gradient-to-b from-ink/60 to-transparent'}`}
      >
        <nav
          aria-label="Primary"
          className={`container-site flex items-center justify-between gap-6 transition-[height] duration-500 ease-lux ${solid ? 'h-nav' : 'h-24'}`}
        >
          <SmartLink href="/" className="focus-ring group flex shrink-0 items-center" aria-label={`${site.name} home`}>
            <img
              src={site.logo.src}
              alt={site.logo.alt}
              width="160"
              height="56"
              className={`w-auto object-contain transition-[height,transform] duration-500 ease-lux group-hover:scale-[1.03] ${solid ? 'h-12' : 'h-14 lg:h-16'}`}
            />
          </SmartLink>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => {
              const active = isActive(link)
              const color = active ? activeClass : 'text-bone/75'
              return link.menu ? (
                <li key={link.label} onMouseEnter={() => open(link.menu)} onMouseLeave={close}>
                  <button
                    type="button"
                    aria-expanded={openMenu === link.menu}
                    aria-controls={`menu-${link.menu}`}
                    onClick={() => setOpenMenu((v) => (v === link.menu ? null : link.menu))}
                    className={`flex items-center gap-1.5 ${linkClass} ${openMenu === link.menu ? activeClass : color}`}
                  >
                    {link.label}
                    <ChevronDown
                      aria-hidden
                      className={`h-3.5 w-3.5 text-gold transition-transform duration-300 ${openMenu === link.menu ? 'rotate-180' : ''}`}
                    />
                  </button>
                </li>
              ) : (
                <li key={link.label}>
                  <SmartLink href={link.href} aria-current={active ? 'page' : undefined} className={`${linkClass} ${color}`}>
                    {link.label}
                  </SmartLink>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-6 lg:flex">
            <a href={phone.href} className="group hidden items-center gap-3 xl:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] uppercase tracking-[0.24em] text-bone/50">Call us</span>
                <span className="block text-[13px] font-medium text-bone">{phone.label}</span>
              </span>
            </a>
            <SmartLink
              href={navCta.href}
              className="focus-ring group relative inline-flex items-center gap-2 overflow-hidden rounded-sharp border border-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink"
            >
              {/* Gold fill that slides out on hover, revealing the outline */}
              <span aria-hidden className="absolute inset-0 origin-right bg-gold transition-transform duration-500 ease-lux group-hover:scale-x-0" />
              <span className="relative transition-colors duration-500 group-hover:text-gold">{navCta.label}</span>
              <ArrowUpRight className="relative h-3.5 w-3.5 transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-gold" aria-hidden />
            </SmartLink>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen(true)}
            className="focus-ring group flex h-11 w-11 flex-col items-end justify-center gap-1.5 lg:hidden"
          >
            <span className="h-px w-7 bg-bone transition-[width] duration-300 group-hover:w-5" />
            <span className="h-px w-5 bg-gold transition-[width] duration-300 group-hover:w-7" />
            <span className="h-px w-7 bg-bone" />
          </button>
        </nav>

        {/* Hairline that separates the bar from the page */}
        <span aria-hidden className={`absolute inset-x-0 bottom-0 h-px transition-colors duration-500 ${solid ? 'bg-white/10' : 'bg-white/0'}`} />

        {Object.entries(megaMenus).map(([id, menu]) => (
          <MegaMenu
            key={id}
            id={`menu-${id}`}
            menu={menu}
            open={openMenu === id}
            onMouseEnter={() => open(id)}
            onMouseLeave={close}
            onNavigate={() => setOpenMenu(null)}
          />
        ))}
      </header>

      {/* Outside the header: its backdrop-filter would otherwise trap this fixed panel inside it. */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}
