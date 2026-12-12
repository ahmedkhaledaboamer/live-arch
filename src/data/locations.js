// Regional reach map. Coordinates are [longitude, latitude].
// `label` sets where the name sits next to its marker: dx/dy offset and text anchor.

export const reachHeading = {
  eyebrow: 'Regional Reach',
  title: 'From Dubai, Delivering Across the Region',
  intro:
    'Headquartered in Dubai, our design and installation teams deliver turnkey amenities for homes, schools and venues across the UAE, Oman and Saudi Arabia.',
  cta: { label: 'Discuss Your Project', href: '/contact/' },
}

export const hub = {
  id: 'dubai',
  name: 'Dubai',
  country: 'UAE',
  coords: [55.27, 25.2],
  label: { dx: 14, dy: -14, anchor: 'start' },
}

export const destinations = [
  { id: 'abu-dhabi', name: 'Abu Dhabi', country: 'UAE', coords: [54.37, 24.45], label: { dx: -12, dy: 26, anchor: 'end' } },
  { id: 'muscat', name: 'Muscat', country: 'Oman', coords: [58.41, 23.59], label: { dx: 12, dy: 24, anchor: 'start' } },
  { id: 'salalah', name: 'Salalah', country: 'Oman', coords: [54.09, 17.02], label: { dx: 14, dy: 6, anchor: 'start' } },
  { id: 'dammam', name: 'Dammam', country: 'KSA', coords: [50.1, 26.43], label: { dx: -12, dy: -10, anchor: 'end' } },
  { id: 'riyadh', name: 'Riyadh', country: 'KSA', coords: [46.72, 24.71], label: { dx: 0, dy: 30, anchor: 'middle' } },
  { id: 'jeddah', name: 'Jeddah', country: 'KSA', coords: [39.19, 21.49], label: { dx: -14, dy: 6, anchor: 'end' } },
]
