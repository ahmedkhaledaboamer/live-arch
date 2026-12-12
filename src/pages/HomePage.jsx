import About from '../components/sections/About'
import Brands from '../components/sections/Brands'
import Contact from '../components/sections/Contact'
import Hero from '../components/sections/Hero'
import LatestPosts from '../components/sections/LatestPosts'
import Projects from '../components/sections/Projects'
import Reach from '../components/sections/Reach'
import Services from '../components/sections/Services'
import Stats from '../components/sections/Stats'
import Testimonials from '../components/sections/Testimonials'
import Values from '../components/sections/Values'
import Seo from '../components/ui/Seo'

export default function HomePage({ meta }) {
  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <Hero />
      <About />
      <Values />
      <Services />
      <Projects />
      <Brands />
      <Stats />
      <Reach />
      <Testimonials />
      <LatestPosts />
      <Contact />
    </>
  )
}
