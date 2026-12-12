import { Compass, Eye, Gem } from 'lucide-react'
import { values, valuesHeading } from '../../data/home'
import BackgroundLayer from '../ui/BackgroundLayer'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ValueCard from '../ui/ValueCard'

const icons = { compass: Compass, eye: Eye, gem: Gem }

export default function Values() {
  return (
    <section aria-label="Mission, vision and why us" className="relative overflow-hidden bg-bone pb-section lg:pb-section-lg">
      <BackgroundLayer arch="right" />
      <div className="container-site relative">
        <Reveal className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={valuesHeading.eyebrow} title={valuesHeading.title} size="md" className="max-w-2xl" />
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {values.map((value, i) => (
            <Reveal as="li" key={value.title} delay={i * 90}>
              {/* The middle card sits lower for a staggered rhythm on wide screens. */}
              <div className={`h-full ${i === 1 ? 'md:translate-y-10' : ''}`}>
                <ValueCard {...value} index={i} icon={icons[value.icon] ?? Gem} />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
