// Hand corrections on top of the imported content, keyed by page id.
// Use this for things the source site gets wrong (a logo used as a hero photo, a missing hero, a clumsy title).

const img = (name, alt) => ({ src: `/images/site/${name}.webp`, alt })

export default {
  'architectural-fitout-design-consultancy-in-dubai': {
    title: 'Architecture & Interior Design Consultancy in Dubai',
    heroImage: img('2026-04-architects-dubai-uae', 'LAAD architecture and design studio in Dubai'),
  },
  'sauna-steam-room-turnkey-project-in-duabi': {
    heroImage: img('2025-10-sauna-steam-banner', 'A bespoke timber sauna with concealed warm lighting'),
  },
  'steam-room': {
    heroImage: img('2025-05-steam-room1', 'A custom steam room with stone finishes'),
  },
  'residential-amenities-in-dubai-uae': { title: 'Luxury Residential Amenities in Dubai & UAE' },
  'commercial-amenities': { title: 'Commercial Amenities Solutions in Dubai & UAE' },
  'acoustics-products-in-dubai': { title: 'Premium Acoustic Solutions in Dubai & UAE' },
  'wall-acoustics': { title: 'Wall Acoustics: Enhancing Sound Quality in Your Space' },
  'ceiling-acoustics': { title: 'Ceiling Acoustics' },
  'mlv-mass-loaded-vinyl': { title: 'Mass Loaded Vinyl (MLV) Soundproofing in the UAE' },
  'kef-speakers-in-dubai': { title: 'KEF Speakers in Dubai' },
  'waterfall-audio-in-dubai': { title: 'Waterfall Audio in Dubai' },
  'genelec-suppliers-in-dubai': { title: 'Genelec Loudspeakers in Dubai' },
  'home-theater-installation-in-dubai-transform-your-entertainment-experience': {
    heroImage: img('2025-09-home-theater-in-duabi', 'A private home theatre with starlit ceiling'),
  },
  'bespoke-home-cinema-systems-in-dubai-redefining-luxury-entertainment-at-home': {
    heroImage: img('2025-10-dedicated-home-theater-solution', 'A dedicated home cinema room'),
  },
  'create-your-dream-wellness-space-with-custom-saunas-in-dubai': {
    heroImage: img('2025-10-sauna-steam-banner', 'A custom sauna in Dubai'),
  },
}
