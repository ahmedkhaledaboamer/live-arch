import Button from '../components/ui/Button'
import Seo from '../components/ui/Seo'

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found - Live Arch" />
      <section className="flex min-h-[80svh] items-center bg-ink pt-nav text-bone">
        <div className="container-site">
          <p className="text-[11px] font-semibold uppercase tracking-[0.36em] text-gold">Error 404</p>
          <h1 className="mt-6 max-w-3xl font-serif text-6xl font-light leading-none sm:text-7xl">This page has moved or no longer exists.</h1>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href="/">Back to Home</Button>
            <Button href="/contact/" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
