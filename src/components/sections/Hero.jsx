import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Award, Ruler, ShieldCheck } from 'lucide-react'
import { hero } from '../../data/home'
import { hasFinePointer, prefersReducedMotion } from '../../lib/motion'
import { grain } from '../ui/BackgroundLayer'
import Button from '../ui/Button'
import Img from '../ui/Img'
import SmartLink from '../ui/SmartLink'

const SLIDE_MS = 7000
const trustIcons = [Ruler, ShieldCheck, Award]
const pad = (n) => String(n).padStart(2, '0')
const delay = (ms) => ({ animationDelay: `${ms}ms` })

/** A headline line that slides up from behind a mask. */
function Line({ children, ms }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className="block animate-line-up" style={delay(ms)}>
        {children}
      </span>
    </span>
  )
}

export default function Hero() {
  const { slides } = hero
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const media = useRef(null)

  const go = useCallback((i) => setActive((i + slides.length) % slides.length), [slides.length])

  // Auto-advance; restarts whenever the slide changes so a click gets a full interval.
  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const t = window.setTimeout(() => go(active + 1), SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [active, paused, go])

  // Gentle parallax: the photos drift a few pixels against the pointer.
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return
    let frame = 0
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * -18
        const y = (e.clientY / window.innerHeight - 0.5) * -12
        if (media.current) media.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.04)`
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <section
      id="top"
      aria-label="Introduction"
      aria-roledescription="carousel"
      className="relative flex min-h-[640px] flex-col overflow-hidden bg-ink text-bone [height:100svh]"
    >
      {/* Slides: cross-fade with a slow zoom-out on the active photo */}
      <div ref={media} className="absolute -inset-4 transition-transform duration-[1200ms] ease-out will-change-transform">
        {slides.map((slide, i) => (
          <Img
            key={slide.image.src}
            src={slide.image.src}
            alt={i === active ? slide.image.alt : ''}
            priority={i === 0}
            aria-hidden={i !== active}
            // Opacity cross-fades in 1.6s; the active photo zooms out slowly over 8s.
            style={{ transitionDuration: i === active ? '1600ms, 8000ms' : '1600ms, 1600ms' }}
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] ease-out ${
              i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Shading, vignette and grain */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/20" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <div aria-hidden className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: grain }} />

      <div className="container-site relative flex flex-1 flex-col pt-28 lg:pt-32">
        <div className="flex flex-1 items-center">
          <div className="max-w-[860px]">
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.36em] text-gold">
              <span aria-hidden className="h-px w-12 origin-left animate-grow-x bg-gold" style={delay(200)} />
              <span className="animate-rise" style={delay(300)}>
                {hero.eyebrow}
              </span>
            </p>

            <h1 className="mt-7 font-serif font-light leading-[0.98] tracking-[-0.015em] [font-size:clamp(46px,min(8.2vw,11.5vh),118px)]">
              <Line ms={350}>Luxury Amenities</Line>
              <Line ms={480}>
                in <em className="font-normal italic text-gold">Dubai</em>
              </Line>
            </h1>

            <p className="mt-7 max-w-[34rem] animate-rise text-[15px] leading-[1.8] text-bone/75 sm:text-base" style={delay(700)}>
              {hero.sub}
            </p>

            <div className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row sm:gap-4" style={delay(820)}>
              <Button href={hero.primary.href} className="group">
                {hero.primary.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Button>
              <Button href={hero.secondary.href} variant="outline">
                {hero.secondary.label}
              </Button>
            </div>
          </div>

          {/* Slide navigation (large screens) */}
          <nav
            aria-label="Featured amenities"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="ml-auto hidden w-56 animate-rise lg:block"
            style={delay(1000)}
          >
            <p className="mb-5 font-serif text-[15px] text-bone/60">
              <span className="text-3xl text-bone">{pad(active + 1)}</span> / {pad(slides.length)}
            </p>
            <ul className="space-y-1">
              {slides.map((slide, i) => (
                <li key={slide.label}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === active}
                    className={`group flex w-full items-center gap-4 py-2.5 text-left text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                      i === active ? 'text-bone' : 'text-bone/45 hover:text-bone/80'
                    }`}
                  >
                    <span className="relative h-px w-10 shrink-0 overflow-hidden bg-bone/20">
                      {i === active && (
                        <span
                          key={`${active}-${paused}`}
                          className="absolute inset-0 origin-left bg-gold"
                          style={{
                            animation: paused ? 'none' : `grow-x ${SLIDE_MS}ms linear both`,
                            transform: paused ? 'scaleX(1)' : undefined,
                          }}
                        />
                      )}
                    </span>
                    {slide.label}
                  </button>
                </li>
              ))}
            </ul>
            <SmartLink
              href={slides[active].href}
              className="focus-ring group mt-6 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold"
            >
              Discover {slides[active].label}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </SmartLink>
          </nav>
        </div>

        {/* Mobile slide dots */}
        <div className="mt-8 flex gap-2 lg:hidden">
          {slides.map((slide, i) => (
            <button
              key={slide.label}
              type="button"
              aria-label={`Show ${slide.label}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className={`h-1 rounded-full transition-[width,background-color] duration-500 ${i === active ? 'w-10 bg-gold' : 'w-4 bg-bone/30'}`}
            />
          ))}
        </div>

        {/* Trust strip + scroll cue */}
        <div className="mt-8 flex animate-rise items-end gap-8 border-t border-white/15 py-6 lg:mt-10" style={delay(1100)}>
          <ul className="grid flex-1 gap-3 sm:grid-cols-3 sm:gap-8">
            {hero.trust.map((label, i) => {
              const Icon = trustIcons[i % trustIcons.length]
              return (
                <li key={label} className="flex items-center gap-3 text-[13px] text-bone/75">
                  <Icon className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden />
                  {label}
                </li>
              )
            })}
          </ul>
          <a href="#about" className="hidden shrink-0 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-bone/60 hover:text-gold md:flex">
            Scroll
            <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-bone/15">
              <span className="absolute inset-0 animate-scroll-cue bg-gold" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
