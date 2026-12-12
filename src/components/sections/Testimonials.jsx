import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials, testimonialsHeading } from '../../data/testimonials'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import StarRating from '../ui/StarRating'

const pad = (n) => String(n).padStart(2, '0')

const arrowClass =
  'focus-ring flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-150 hover:border-gold hover:bg-gold hover:text-ink'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = (step) => {
    setDirection(step)
    setIndex((i) => (i + step + testimonials.length) % testimonials.length)
  }

  const current = testimonials[index]

  return (
    <section aria-label="Testimonials" className="section-y bg-bone-2">
      <div className="container-site grid gap-14 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <Reveal className="flex flex-col">
          <SectionHeading
            eyebrow={testimonialsHeading.eyebrow}
            title={testimonialsHeading.title}
            size="md"
          />
          <div className="mt-10 hidden overflow-hidden rounded-sharp lg:block">
            <img
              src={testimonialsHeading.image.src}
              alt={testimonialsHeading.image.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={60} className="flex flex-col">
          <span aria-hidden className="font-serif text-[140px] leading-[0.6] text-gold lg:text-[180px]">
            “
          </span>

          <div className="relative mt-6 min-h-[300px] sm:min-h-[260px]" aria-live="polite">
            <figure
              key={current.id}
              className={direction > 0 ? 'animate-slide-from-right' : 'animate-slide-from-left'}
            >
              <StarRating value={current.rating} />
              <blockquote className="mt-6 font-serif text-[26px] font-light leading-[1.35] text-ink sm:text-[32px] lg:text-[36px]">
                {current.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-gold" />
                <span>
                  <span className="block text-[15px] font-semibold text-ink">{current.name}</span>
                  <span className="block text-[13px] text-stone-dark">{current.location}</span>
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-ink/15 pt-6">
            <p className="font-serif text-xl text-stone-dark">
              <span className="text-ink">{pad(index + 1)}</span> / {pad(testimonials.length)}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => go(-1)}
                className={`${arrowClass} border-ink/20 text-ink`}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => go(1)}
                className={`${arrowClass} border-ink bg-ink text-bone`}
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
