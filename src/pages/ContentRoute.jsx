import { Navigate, useLocation } from 'react-router-dom'
import { getMeta } from '../content'
import AboutPage from './AboutPage'
import BlogPage from './BlogPage'
import ContactPage from './ContactPage'
import ContentPage from './ContentPage'
import HomePage from './HomePage'
import NotFoundPage from './NotFoundPage'
import PostPage from './PostPage'
import ProjectPage from './ProjectPage'
import ProjectsPage from './ProjectsPage'

const byType = {
  home: HomePage,
  about: AboutPage,
  contact: ContactPage,
  projects: ProjectsPage,
  blog: BlogPage,
  project: ProjectPage,
  post: PostPage,
}

/** Every page is addressed by its original WordPress path, so the content index is the router. */
export default function ContentRoute() {
  const { pathname, search, hash } = useLocation()
  const meta = getMeta(pathname)
  if (!meta) return <NotFoundPage />
  if (meta.path !== pathname) return <Navigate replace to={`${meta.path}${search}${hash}`} />
  const Page = byType[meta.type] ?? ContentPage
  return <Page key={meta.id} meta={meta} />
}
