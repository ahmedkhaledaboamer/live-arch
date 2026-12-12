import { ArrowUpRight } from 'lucide-react'
import ImageZoom from './ImageZoom'

/** A project tile: photo with name/category revealed on hover (always visible on touch screens). */
export default function ProjectCard({ project, aspect = 'aspect-[4/3]' }) {
  return (
    <ImageZoom
      href={project.href}
      src={project.image?.src}
      alt={project.image?.alt || project.name}
      zoom="group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
      className="focus-ring block rounded-sharp bg-bone-2"
      imgClassName={`${aspect} h-full`}
    >
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/30 to-transparent p-6 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
          {project.category}
          {project.location && <span className="text-bone/60"> · {project.location}</span>}
        </p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h3 className="font-serif text-2xl font-normal leading-tight text-bone">{project.name}</h3>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-gold" aria-hidden />
        </div>
      </div>
    </ImageZoom>
  )
}
