import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { about, stats } from '../../data/home'
import useScrollProgress from '../../hooks/useScrollProgress'
import { prefersReducedMotion } from '../../lib/motion'
import Img from '../ui/Img'
import BackgroundLayer from '../ui/BackgroundLayer'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import SmartLink from '../ui/SmartLink'

const [years] = stats

/** Arched main photo, overlapping inset, gold frame and badge — each layer drifts at its own pace. */
function Collage() {
  const [main, inset] = about.images
  const box = useRef(null)
  const layers = useRef([])

  useScrollProgress((p) => {
    if (prefersReducedMotion()) return
    const shift = p - 1 // -1 as the section enters, 0 (resting) once it reaches mid-screen
    const speeds = [-18, 34, -8, 22] // main, inset, frame, badge (px)
    layers.current.forEach((el, i) => {
      if (el) el.style.transform = `translate3d(0, ${(shift * speeds[i]).toFixed(1)}px, 0)`
    })
  }, box)

  const layer = (i) => (el) => (layers.current[i] = el)

  return (
    <div ref={box} className="relative mx-auto aspect-[10/11] w-full max-w-[700px] sm:aspect-[6/5]">
      {/* Gold outline behind the arch */}
      <div ref={layer(2)} aria-hidden className="absolute right-0 top-0 h-[90%] w-[60%] will-change-transform">
        <div className="h-full w-full translate-x-3 -translate-y-3 rounded-t-full border border-gold/60 sm:translate-x-5 sm:-translate-y-5" />
      </div>

      {/* Main arched photo */}
      <div ref={layer(0)} className="absolute right-0 top-0 h-[90%] w-[60%] will-change-transform">
        <div className="group h-full w-full overflow-hidden rounded-t-full bg-bone-2 shadow-[0_40px_80px_-40px_rgba(14,14,14,0.45)]">
          <Img
            src={main.src}
            alt={main.alt}
            className="h-full w-full scale-[1.06] object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.12]"
          />
        </div>
      </div>

      {/* Inset photo */}
      <div ref={layer(1)} className="absolute bottom-0 left-0 w-[46%] will-change-transform">
        <div className="group overflow-hidden border-[6px] border-bone bg-bone-2 shadow-[0_30px_60px_-30px_rgba(14,14,14,0.5)] sm:border-[10px]">
          <Img
            src={inset.src}
            alt={inset.alt}
            className="aspect-[4/5] h-full w-full object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.08]"
          />
        </div>
      </div>

      {/* Experience badge */}
      <div ref={layer(3)} className="absolute bottom-[14%] right-0 will-change-transform sm:bottom-[18%] sm:right-[-4%]">
        <div className="flex items-center gap-3 bg-ink px-4 py-3 text-bone shadow-xl sm:gap-4 sm:px-7 sm:py-6">
          <span className="font-serif text-4xl font-light leading-none text-gold sm:text-6xl">
            {years.value}
            {years.suffix}
          </span>
          <span className="max-w-[6rem] text-[9px] font-semibold uppercase leading-relaxed tracking-[0.2em] sm:max-w-[7rem] sm:text-[10px] sm:tracking-[0.22em] text-bone/70">
            {years.label}
          </span>
        </div>
      </div>

      {/* Caption along the arch */}
      <p className="absolute bottom-[2%] right-0 hidden items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-stone-dark sm:flex">
        <span aria-hidden className="h-px w-10 bg-gold" />
        {about.caption}
      </p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-y relative overflow-hidden bg-bone">
      <BackgroundLayer arch="left" />
      <div className="container-site relative grid items-center gap-16 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          {about.body.map((p) => (
            <p key={p.slice(0, 20)} className="mt-8 max-w-lg text-base leading-[1.8] text-stone-dark">
              {p}
            </p>
          ))}
          <SmartLink
            href={about.link.href}
            className="focus-ring group mt-10 inline-flex items-center gap-3 border-b border-gold pb-1.5 text-[12px] font-semibold uppercase tracking-button text-ink"
          >
            {about.link.label}
            <ArrowRight className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
          </SmartLink>
        </Reveal>

        <Reveal delay={100} className="w-full">
          <Collage />
        </Reveal>
      </div>
    </section>
  )
}
