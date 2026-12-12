import BlockRenderer from '../components/blocks/BlockRenderer'
import CtaBand from '../components/layout/CtaBand'
import PageHero from '../components/layout/PageHero'
import ProjectCard from '../components/ui/ProjectCard'
import Seo from '../components/ui/Seo'
import { projects } from '../data/projects'
import usePageData from '../hooks/usePageData'
import { crumbsFor } from './breadcrumbs'
import PageLoading from './PageLoading'
import { withGallery } from './withGallery'

export default function ProjectPage({ meta }) {
  const page = usePageData(meta.id)
  const index = projects.findIndex((p) => p.id === meta.id)
  const project = projects[index]
  const more = [1, 2, 3].map((n) => projects[(index + n) % projects.length]).filter((p) => p && p.id !== meta.id)

  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <PageHero title={project?.name ?? meta.title} eyebrow="Project" image={meta.heroImage} breadcrumbs={crumbsFor(meta)}>
        {project && (
          <dl className="flex flex-wrap gap-x-12 gap-y-4 border-t border-gold/30 pt-6">
            {[
              ['Category', project.category],
              ['Location', project.location],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-bone/50">{k}</dt>
                <dd className="mt-1 text-[15px] text-bone">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </PageHero>
      {page ? <BlockRenderer blocks={withGallery(page)} /> : <PageLoading />}
      <section aria-label="More projects" className="section-y border-t border-ink/10 bg-bone">
        <div className="container-site">
          <h2 className="font-serif text-4xl font-light text-ink">More Projects</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <li key={p.id}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
