// Service lists for the home page, menus, footer and contact form — built from the imported pages.
import { getMeta, pagesInGroup } from '../content'

// Short card copy per service (the pages themselves carry the long copy).
const blurbs = {
  'home-cinema-designers-in-dubai': 'Reference picture and sound, engineered acoustics and recliner seating.',
  'home-gym-turnkey-in-dubai': 'Private training spaces with pro equipment, flooring and climate control.',
  'swimming-pool-construction-in-dubai': 'Infinity, lap and plunge pools — designed, built and maintained.',
  'jacuzzi-in-dubai': 'Hydrotherapy with adjustable jets, ambient light and smart controls.',
  'sauna-steam-room-turnkey-project-in-duabi': 'Nordic spruce saunas with custom benches and genuine heaters.',
  'home-spa-turnkey-in-dubai': 'Spa rooms, Moroccan and Turkish baths, fitted out end to end.',
  'steam-room': 'Steam rooms engineered for humidity, insulation and the UAE climate.',
  'luxury-home-amenities-kids-play-area-in-dubai': 'Safe, imaginative playrooms and outdoor play areas.',
  'flooring-solutions-in-dubai': 'Hardwood, SPC/LVT, vinyl, carpet, rubber and WPC decking.',
  'office-silent-pods-in-dubai': 'Soundproof single, duo and meeting pods for open offices.',
  'podcast-rooms-designers-in-dubai': 'Broadcast-ready studios with acoustics, climate and lighting.',
  'gaming-centre-designers-in-dubai': 'Immersive gaming rooms and eSports venues.',
  'sports-turnkey-companies-in-dubai': 'Sports flooring, jogging tracks and equipment to international standards.',
  'auditorium-turnkey-projects-designers-in-dubai': 'Auditorium consultancy, acoustics, staging and seating.',
}

const toService = (page) => ({
  id: page.id,
  title: page.name,
  description: blurbs[page.id] ?? page.description,
  image: page.heroImage,
  href: page.path,
})

export const residential = pagesInGroup('residential').map(toService)
export const commercial = pagesInGroup('commercial').map(toService)
export const acoustics = pagesInGroup('acoustics').map(toService)
export const brands = pagesInGroup('brands').map(toService)

export const hubs = {
  residential: getMeta('/residential-amenities-in-dubai-uae/'),
  commercial: getMeta('/commercial-amenities/'),
  acoustics: getMeta('/acoustics-products-in-dubai/'),
}

export const servicesHeading = {
  eyebrow: 'Our Services',
  title: 'Amenities, engineered to be lived in',
  intro:
    'From a private screening room to a full auditorium, every space is designed, engineered and installed by one team.',
}

export const serviceTabs = [
  { id: 'residential', label: 'Residential', items: residential, hub: hubs.residential },
  { id: 'commercial', label: 'Commercial', items: commercial, hub: hubs.commercial },
]

/** Options for the contact form's service field. */
export const serviceOptions = [
  ...residential.map((s) => s.title),
  ...commercial.map((s) => s.title),
  'Acoustic Products',
  'Audio Equipment (KEF, Genelec, Waterfall)',
  'Architecture & Interior Design (LAAD)',
  'Other',
]
