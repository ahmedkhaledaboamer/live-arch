// Project listing details the export doesn't carry in a usable form (category, location, short name).
// Keyed by page id; the rest (images, story) comes from the imported project pages.
import { pagesOfType } from '../content'

const details = {
  'emirates-hills-home-theatre-project': { name: 'Emirates Hills Home Theatre', category: 'Residential', location: 'Emirates Hills, Dubai' },
  'adnoc-auditorium-revamp-project-al-dana': { name: 'ADNOC Auditorium Revamp – Al Dana', category: 'Corporate', location: 'UAE' },
  'gems-school-of-research-and-innovation': { name: 'GEMS School of Research and Innovation', category: 'Education', location: 'Dubai' },
  'al-yasmina-british-school-project': { name: 'Al Yasmina British School – Aldar', category: 'Education', location: 'Abu Dhabi' },
  'multipurpose-hall-north-gate-british-school': { name: 'North Gate British School – Multipurpose Hall', category: 'Education', location: 'UAE' },
  'music-room-acoustic-cloud-ceiling-project-emirates-school-al-barsha': { name: 'Emirates School – Music Room & Cloud Ceiling', category: 'Education', location: 'Al Barsha, Dubai' },
  'wpc-decking-nikki-beach-pearl-jumeriah': { name: 'Nikki Beach Pearl Jumeirah – Decking', category: 'Hospitality', location: 'Pearl Jumeirah, Dubai' },
  'binghati-wpc-cladding-project': { name: 'Binghati – WPC Cladding', category: 'Commercial', location: 'Dubai' },
  'wpc-pergola-yas-acres-abu-dhabi': { name: 'WPC Pergola – Yas Acres', category: 'Outdoor', location: 'Yas Acres, Abu Dhabi' },
  'yas-acres-project-for-gcl-company-pergolla-work-abudhabi': { name: 'Aluminium Pergola – Yas Acres for GCL', category: 'Outdoor', location: 'Yas Acres, Abu Dhabi' },
}

// Order shown on the site: the strongest work first.
const order = Object.keys(details)

export const projects = pagesOfType('project')
  .map((p) => ({
    id: p.id,
    href: p.path,
    image: p.heroImage,
    title: p.title,
    ...details[p.id],
  }))
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))

export const projectCategories = ['All', ...new Set(projects.map((p) => p.category))]

export const projectsHeading = {
  eyebrow: 'Featured Projects',
  title: 'Experience Powerful, Thoughtful Interior Design',
  cta: { label: 'View All Projects', href: '/projects/' },
}
