import { useState } from 'react'
import { Check, Mail, MapPin, Phone } from 'lucide-react'
import { serviceOptions } from '../../data/services'
import { site, whatsappLink } from '../../data/site'
import { contactInitialValues, validateContact, validateField } from '../../lib/validators'
import { WhatsAppIcon } from '../layout/FloatingWhatsApp'
import Button from '../ui/Button'
import FormField from '../ui/FormField'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const CONTACT = {
  eyebrow: 'Start a Project',
  title: 'Have a Project in Mind? Let’s Talk.',
  intro: 'Tell us about the space. A design consultant will be in touch within one working day.',
  whatsapp: 'Chat on WhatsApp',
  submit: 'Send Message',
  note: 'We reply within one working day.',
  success: 'Thank you — your message is with our team. We’ll be in touch within one working day.',
  whatsappSent: 'WhatsApp has opened with your message ready — just press send and our team will reply shortly.',
  error: 'Sorry, the message could not be sent. Please try again, or reach us on WhatsApp or by phone.',
}

// Set VITE_FORM_ENDPOINT (e.g. a Formspree URL) to receive submissions by email.
// Without it the form hands the message to WhatsApp, so it always reaches the team.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

const compose = (v) =>
  [`New enquiry from the website`, `Name: ${v.name}`, `Email: ${v.email}`, v.phone ? `Phone: ${v.phone}` : null, `Service: ${v.service}`, '', v.message]
    .filter((line) => line !== null)
    .join('\n')

export default function Contact({ defaultService = '' }) {
  const [values, setValues] = useState({ ...contactInitialValues, service: defaultService })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | whatsapp | error

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  // Check a field when the visitor leaves it, but only once they've typed something.
  const onBlur = (event) => {
    const { name, value } = event.target
    if (!value) return
    setErrors((e) => ({ ...e, [name]: validateField(name, value) || undefined }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const next = validateContact(values)
    setErrors(next)
    const [firstInvalid] = Object.keys(next)
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    if (!ENDPOINT) {
      window.open(whatsappLink(compose(values)), '_blank', 'noopener')
      setStatus('whatsapp')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: `Website enquiry: ${values.service}` }),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const done = status === 'sent' || status === 'whatsapp'

  const field = (name) => ({ value: values[name], error: errors[name], onChange, onBlur })

  return (
    <section id="contact" className="section-y bg-bone">
      <div className="container-site grid lg:grid-cols-[5fr_7fr]">
        {/* CTA panel */}
        <Reveal className="flex flex-col bg-ink p-8 text-bone sm:p-12">
          <SectionHeading
            on="dark"
            size="sm"
            eyebrow={CONTACT.eyebrow}
            title={CONTACT.title}
            intro={CONTACT.intro}
          />

          <ul className="mt-12 space-y-6 border-t border-gold/25 pt-10">
            <li className="flex gap-4">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <div className="space-y-1">
                {site.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="block text-[15px] text-bone transition-colors duration-150 hover:text-gold"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a
                href={`mailto:${site.email}`}
                className="text-[15px] text-bone transition-colors duration-150 hover:text-gold"
              >
                {site.email}
              </a>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <address className="text-[15px] not-italic leading-relaxed text-bone">{site.address}</address>
            </li>
          </ul>

          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="focus-ring mt-12 inline-flex items-center justify-center gap-3 self-start rounded-sharp border border-bone/30 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-bone transition-colors duration-150 hover:border-whatsapp hover:text-whatsapp lg:mt-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {CONTACT.whatsapp}
          </a>
        </Reveal>

        {/* Form */}
        <Reveal
          delay={60}
          className="border border-t-0 border-ink/10 bg-white p-8 sm:p-12 lg:border-l-0 lg:border-t"
        >
          {done ? (
            <div role="status" className="flex h-full flex-col items-start justify-center py-16">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold">
                <Check className="h-6 w-6 text-gold-deep" />
              </span>
              <p className="mt-8 max-w-md font-serif text-3xl font-light leading-snug text-ink">
                {status === 'whatsapp' ? CONTACT.whatsappSent : CONTACT.success}
              </p>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
              <FormField id="name" label="Name" autoComplete="name" {...field('name')} />
              <FormField id="email" label="Email" type="email" autoComplete="email" {...field('email')} />
              <FormField
                id="phone"
                label="Phone"
                type="tel"
                autoComplete="tel"
                optional
                {...field('phone')}
              />
              <FormField
                id="service"
                label="Service"
                as="select"
                placeholder="Select a service"
                options={serviceOptions}
                {...field('service')}
              />
              <FormField
                id="message"
                label="Message"
                as="textarea"
                placeholder="Tell us about your space, timeline and ideas"
                className="sm:col-span-2"
                {...field('message')}
              />
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p role={status === 'error' ? 'alert' : undefined} className={`text-[12px] ${status === 'error' ? 'text-red-700' : 'text-stone-dark'}`}>
                  {status === 'error' ? CONTACT.error : CONTACT.note}
                </p>
                <Button type="submit" on="light" size="lg" disabled={status === 'sending'} className="disabled:opacity-60">
                  {status === 'sending' ? 'Sending…' : CONTACT.submit}
                </Button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
