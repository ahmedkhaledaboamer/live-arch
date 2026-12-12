import { useState } from 'react'
import PageHero from '../components/layout/PageHero'
import CtaBand from '../components/layout/CtaBand'
import ProjectCard from '../components/ui/ProjectCard'
import Reveal from '../components/ui/Reveal'
import Seo from '../components/ui/Seo'
import { projectCategories, projects } from '../data/projects'
import { crumbsFor } from './breadcrumbs'

export default function ProjectsPage({ meta }) {
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? projects : projects.filter((p) => p.category === category)

  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <PageHero
        title="Our Design Gallery"
        eyebrow="Projects"
        lead="Residences, schools, auditoriums and hospitality venues across the UAE — designed, engineered and delivered by Live Arch."
        image={meta.heroImage}
        breadcrumbs={crumbsFor(meta)}
      />
      <section className="section-y bg-bone">
        <div className="container-site">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`focus-ring px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-150 ${
                  category === c ? 'bg-ink text-bone' : 'border border-ink/15 text-stone-dark hover:border-gold hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <ul key={category} className="mt-12 grid animate-fade-up gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((project, i) => (
              <Reveal as="li" key={project.id} delay={(i % 3) * 60}>
                <ProjectCard project={project} aspect="aspect-[4/3]" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
