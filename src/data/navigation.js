// Navbar, mega-menus and footer columns. Built from the imported pages so menus never drift from the content.
import { acoustics, brands, commercial, hubs, residential } from './services'

const items = (list) => list.map((s) => ({ label: s.title, href: s.href }))

export const LAAD_PATH = '/architectural-fitout-design-consultancy-in-dubai/'

export const navLinks = [
  { label: 'About', href: '/about-us/' },
  { label: 'Services', menu: 'services' },
  { label: 'Trading', menu: 'trading' },
  { label: 'LAAD', href: LAAD_PATH },
  { label: 'Projects', href: '/projects/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
]

export const navCta = { label: 'Get a Quote', href: '/contact/' }

export const megaMenus = {
  services: {
    columns: [
      { title: 'Residential Amenities', href: hubs.residential.path, items: items(residential) },
      { title: 'Commercial Amenities', href: hubs.commercial.path, items: items(commercial) },
    ],
    promo: {
      text: 'Every space is designed, engineered and delivered turnkey.',
      cta: { label: 'Book a Consultation', href: '/contact/' },
    },
  },
  trading: {
    columns: [
      { title: 'Audio Brands', items: items(brands) },
      { title: 'Acoustics Products', href: hubs.acoustics.path, items: items(acoustics) },
    ],
    promo: {
      text: 'Authorised supply and expert installation of KEF, Genelec and Waterfall Audio.',
      cta: { label: 'Request a Product', href: '/contact/' },
    },
  },
}

export const footerColumns = [
  { title: 'Residential', items: items(residential) },
  { title: 'Commercial', items: items(commercial) },
  {
    title: 'Company',
    items: [
      { label: 'About Us', href: '/about-us/' },
      { label: 'LAAD Design', href: LAAD_PATH },
      { label: 'Acoustics Products', href: hubs.acoustics.path },
      ...items(brands),
      { label: 'Projects', href: '/projects/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
]
