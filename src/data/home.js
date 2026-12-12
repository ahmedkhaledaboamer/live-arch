// Home page copy — taken from the live site (live-arch.com), lightly tightened for the new layout.

const img = (name, alt) => ({ src: `/images/site/${name}.webp`, alt })

export const hero = {
  eyebrow: 'Luxury Amenities · Dubai',
  title: 'Luxury Amenities in Dubai',
  sub: 'Bespoke home cinemas, private gyms, swimming pools, jacuzzis, saunas and steam rooms — combining cutting-edge technology with timeless design.',
  primary: { label: 'Explore Our Work', href: '/projects/' },
  secondary: { label: 'Book a Consultation', href: '/contact/' },
  image: img('2025-10-home-theatre-design', 'A luxury private home cinema with recliner seating and warm wall lighting'),
  trust: ['Turnkey Design & Build', 'Rigorous Acoustic & Safety Standards', 'Trusted from Emirates Hills to ADNOC'],
  // Background slideshow: each slide names and links to its service.
  slides: [
    { label: 'Home Cinema', href: '/home-cinema-designers-in-dubai/', image: img('2025-10-home-theatre-design', 'A luxury private home cinema with recliner seating and warm wall lighting') },
    { label: 'Swimming Pools', href: '/swimming-pool-construction-in-dubai/', image: img('2025-05-swimmingpooldesign', 'A rooftop infinity pool overlooking the Dubai skyline') },
    { label: 'Home Spa', href: '/home-spa-turnkey-in-dubai/', image: img('2025-05-home-spa-turnkey-project', 'A private home spa treatment room with warm lighting') },
    { label: 'Sauna & Steam', href: '/sauna-steam-room-turnkey-project-in-duabi/', image: img('2025-10-sauna-steam-banner', 'A bespoke timber sauna with concealed warm lighting') },
  ],
}

export const about = {
  eyebrow: 'About Live Arch',
  title: 'Designing the Future One Room at a Time',
  body: [
    'Live Arch is a trusted name in luxury amenities, offering bespoke solutions that transform ordinary spaces into extraordinary lifestyle experiences.',
    'Our experienced team works closely with clients, understanding their unique preferences and vision to craft tailored spaces that reflect personal style and sophistication. With a commitment to exceptional quality, seamless project execution and meticulous attention to detail, Live Arch goes beyond construction — we create immersive spaces that redefine comfort, wellness and luxury living.',
  ],
  link: { label: 'Our Story', href: '/about-us/' },
  images: [
    img('2025-05-live3', 'A luxury villa terrace with an infinity pool at dusk'),
    img('2025-05-live6', 'A private home gym with floor-to-ceiling windows'),
  ],
  caption: 'Luxury residential amenities, Dubai',
}

export const valuesHeading = {
  eyebrow: 'Our Philosophy',
  title: 'Crafted with Purpose, Built to Last',
}

export const values = [
  {
    icon: 'compass',
    title: 'Our Mission',
    image: img('2025-10-dedicated-home-theater-solution', 'A dedicated private home theatre by Live Arch'),
    body: 'To redefine modern living by delivering bespoke luxury amenities that blend design, innovation and functionality — from custom home cinemas and private gyms to exquisite swimming pools and wellness retreats that elevate everyday lifestyles.',
  },
  {
    icon: 'eye',
    title: 'Our Vision',
    image: img('2025-05-livearch-h1-scaled', 'A contemporary luxury residence at dusk'),
    body: 'To become the leading name in luxury lifestyle solutions across the UAE and beyond, setting the benchmark for personalised design, technological excellence and exceptional client experience in every space we transform.',
  },
  {
    icon: 'gem',
    title: 'Why Choose Live Arch?',
    image: img('2025-05-luxuryswimmingpooldesign', 'A luxury swimming pool designed by Live Arch'),
    body: 'We combine technical engineering with high-end luxury design. Trusted by clients from Emirates Hills to ADNOC, we deliver turnkey home cinemas, wellness suites and smart amenities that meet rigorous acoustic and safety standards.',
    featured: true,
  },
]

// Every figure below is stated on the live site (About, LAAD and Acoustics pages).
export const stats = [
  { value: 15, suffix: '+', label: 'Years of Industry Expertise' },
  { value: 200, suffix: '+', label: 'Professionals on the Team' },
  { value: 150, suffix: '+', label: 'Acoustic Panel Options' },
  { text: 'UAE · GCC', label: 'Coverage' },
]
export const statsBackground = '/images/site/2025-09-whatsapp-image-2024-11-05-at-12-01-20-580168aa.webp'

export const brandsStrip = {
  label: 'Authorised supplier & installer',
  brands: [
    { name: 'KEF', href: '/kef-speakers-in-dubai/', className: 'font-sans text-3xl font-extrabold tracking-[0.08em]', hover: 'group-hover:text-[#E2231A]' },
    { name: 'Genelec', href: '/genelec-suppliers-in-dubai/', className: 'font-sans text-3xl font-semibold tracking-tight', hover: 'group-hover:text-[#1F5FAE]' },
    { name: 'Waterfall Audio', href: '/waterfall-audio-in-dubai/', className: 'font-serif text-[28px] italic', hover: 'group-hover:text-[#2E8FB5]' },
    { name: 'Acoustics', href: '/acoustics-products-in-dubai/', className: 'font-sans text-lg font-medium uppercase tracking-[0.28em]', hover: 'group-hover:text-gold-deep' },
  ],
}
