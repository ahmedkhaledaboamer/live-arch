import { Outlet } from 'react-router-dom'
import CustomCursor from './CustomCursor'
import FloatingWhatsApp from './FloatingWhatsApp'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollManager from './ScrollManager'
import ScrollProgress from './ScrollProgress'
import SmoothScroll from './SmoothScroll'

export default function Layout() {
  return (
    <>
      <a
        href="#main"
        className="focus-ring fixed left-4 top-4 z-[80] -translate-y-24 rounded-sharp bg-gold px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollProgress />
      <FloatingWhatsApp />
      <CustomCursor />
    </>
  )
}
