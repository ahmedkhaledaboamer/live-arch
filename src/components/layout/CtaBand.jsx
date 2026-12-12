import { site, whatsappLink } from '../../data/site'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { WhatsAppIcon } from './FloatingWhatsApp'

/** "Have a project in mind?" band shown at the end of inner pages. */
export default function CtaBand({ topic }) {
  return (
    <section className="bg-bone-2 py-20 lg:py-24">
      <Reveal className="container-site flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-eyebrow text-stone-dark">
            <span aria-hidden className="h-px w-8 bg-gold" />
            Start a Project
          </p>
          <h2 className="mt-6 font-serif text-[40px] font-light leading-[1.05] text-ink sm:text-5xl">
            {topic ? `Planning ${/^[aeiou]/i.test(topic) ? 'an' : 'a'} ${topic.toLowerCase()} project?` : 'Have a project in mind?'}
          </h2>
          <p className="mt-6 text-[15px] leading-[1.8] text-stone-dark">
            You deserve nothing less than the best. Tell us about the space and a consultant will be in touch within one
            working day.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Button href="/contact/" on="light" size="lg">
            Send a Message
          </Button>
          <Button
            href={whatsappLink(topic ? `Hi, I'd like to discuss a ${topic} project.` : `Hi ${site.name}, I'd like to discuss a project.`)}
            variant="outline"
            on="light"
            size="lg"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
