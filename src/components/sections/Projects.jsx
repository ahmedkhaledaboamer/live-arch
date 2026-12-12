import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, projectsHeading } from '../../data/projects'
import Button from '../ui/Button'
import Img from '../ui/Img'
import BackgroundLayer from '../ui/BackgroundLayer'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import SmartLink from '../ui/SmartLink'

// Editorial grid on large screens (12 columns): one lead project, then two rows of supporting work.
const layout = [
  'lg:col-span-7 lg:row-span-2 aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto',
  'lg:col-span-5 aspect-[4/3] lg:aspect-auto',
  'lg:col-span-5 aspect-[4/3] lg:aspect-auto',
  'lg:col-span-4 aspect-[4/3]',
  'lg:col-span-4 aspect-[4/3]',
  'lg:col-span-4 aspect-[4/3]',
]

function ProjectTile({ project, index, lead }) {
  return (
    <SmartLink href={project.href} className="focus-ring group relative block h-full w-full overflow-hidden bg-ink">
      <Img
        src={project.image?.src}
        alt={project.image?.alt || project.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.06]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent transition-opacity duration-500 group-hover:from-ink" />

      <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/55 to-transparent" />

      {/* Index */}
      <span className="absolute left-5 top-5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-bone/80 lg:left-7 lg:top-6">
        {String(index + 1).padStart(2, '0')}
        <span aria-hidden className="h-px w-8 bg-gold transition-[width] duration-500 ease-lux group-hover:w-14" />
      </span>

      {/* Caption */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 lg:p-7">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
            {project.category}
            {project.location && <span className="text-bone/60"> · {project.location}</span>}
          </p>
          <h3
            className={`mt-2 font-serif font-light leading-[1.1] text-bone ${
              lead ? 'text-[30px] sm:text-4xl lg:text-[44px]' : 'text-2xl lg:text-[26px]'
            }`}
          >
            {project.name}
          </h3>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </SmartLink>
  )
}

export default function Projects({ limit = 6 }) {
  const { cta } = projectsHeading
  const shown = projects.slice(0, limit)

  return (
    <section id="projects" className="section-y relative overflow-hidden bg-bone">
      <BackgroundLayer arch="left" />
      <div className="container-site relative">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={projectsHeading.eyebrow} title={projectsHeading.title} className="max-w-2xl" />
          <div className="flex items-center gap-8">
            <p className="hidden font-serif text-xl text-stone-dark lg:block">
              <span className="text-ink">{String(shown.length).padStart(2, '0')}</span> / {String(projects.length).padStart(2, '0')}{' '}
              <span className="ml-1 text-[11px] font-sans uppercase tracking-[0.24em]">projects</span>
            </p>
            <SmartLink
              href={cta.href}
              className="focus-ring group hidden shrink-0 items-center gap-3 border-b border-gold pb-1.5 text-[12px] font-semibold uppercase tracking-button text-ink md:inline-flex"
            >
              {cta.label}
              <ArrowRight className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
            </SmartLink>
          </div>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:auto-rows-[300px] lg:grid-cols-12 lg:gap-5">
          {shown.map((project, i) => (
            <Reveal as="li" key={project.id} delay={(i % 3) * 80} className={`${layout[i] ?? 'lg:col-span-4 aspect-[4/3]'} ${i === 0 ? 'sm:col-span-2' : ''}`}>
              <ProjectTile project={project} index={i} lead={i === 0} />
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 flex justify-center md:hidden">
          <Button href={cta.href} variant="outline" on="light">
            {cta.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
