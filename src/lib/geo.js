// Map maths for the dotted region map: projection, land outline, dot grid and arcs.
// Coordinates are [longitude, latitude].

export const BOUNDS = { west: 32, east: 62, south: 12, north: 32 }

// Equirectangular projection, corrected for the region's mid latitude so shapes aren't stretched.
const MID_LAT_COS = Math.cos(((BOUNDS.north + BOUNDS.south) / 2) * (Math.PI / 180))
const SPAN_LON = BOUNDS.east - BOUNDS.west
const SPAN_LAT = BOUNDS.north - BOUNDS.south

export const VIEW = {
  width: 1000,
  height: Math.round((SPAN_LAT / (SPAN_LON * MID_LAT_COS)) * 1000),
}

export function project([lon, lat]) {
  return [
    ((lon - BOUNDS.west) / SPAN_LON) * VIEW.width,
    ((BOUNDS.north - lat) / SPAN_LAT) * VIEW.height,
  ]
}

// Simplified coastline: Arabian Peninsula, the Levant, Iraq, southern Iran and the
// north-east corner of Africa, traced as one shape (seas are the gaps in it).
const LAND = [
  [34.9, 32], [62, 32], [62, 25.2],
  // Iran coast (Gulf of Oman → Persian Gulf)
  [61.6, 25.2], [60, 25.4], [58.8, 25.6], [57.3, 25.8], [56.3, 27.1], [55.5, 26.7], [54, 26.6],
  [52.6, 27.4], [51.4, 27.9], [50.3, 29.2], [49.5, 30], [48.6, 29.9],
  // Kuwait, Saudi east coast, Qatar, UAE
  [48, 29.4], [48.4, 28.4], [49.3, 27.3], [50.1, 26.6], [50.4, 25.6], [50.8, 24.8], [51, 26.1],
  [51.6, 25.9], [51.6, 24.6], [52, 24], [53.5, 24.1], [54.4, 24.4], [55.3, 25.3], [56, 26],
  // Musandam and Oman
  [56.1, 26.4], [56.4, 26.2], [56.3, 25.5], [56.4, 24.9], [57.5, 23.8], [58.6, 23.6], [59.8, 22.4],
  [59, 21.2], [58.5, 20.4], [57.8, 19], [56.8, 18.6], [55.5, 17.6], [54.1, 17], [52.2, 15.6],
  // Yemen south coast → Bab el-Mandeb
  [50, 15], [49, 14.6], [48, 14], [45, 13], [43.5, 12.7],
  // Red Sea, east coast going north
  [43, 13.5], [42.7, 15.5], [42.6, 16.8], [41.6, 18.5], [40.5, 20], [39.2, 21.5], [38.5, 23.5],
  [37.5, 24.6], [36.5, 26], [35.6, 27.5], [34.9, 28.3], [35, 29.5],
  // Sinai and the Gulf of Suez
  [34.6, 28.6], [34.3, 27.8], [33.6, 28.4], [32.6, 29.9], [32.9, 29.3],
  // Red Sea, African coast going south
  [33.6, 27.2], [35.5, 23.9], [37.2, 21], [37.3, 19], [38.6, 17.5], [39.7, 15.6], [41, 14.3],
  [42.5, 13], [43, 12],
  // Map edge and Mediterranean coast
  [32, 12], [32, 31.1], [34.2, 31.3],
]

function isLand([lon, lat]) {
  let inside = false
  for (let i = 0, j = LAND.length - 1; i < LAND.length; j = i++) {
    const [xi, yi] = LAND[i]
    const [xj, yj] = LAND[j]
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

/** Projected [x, y] of every grid dot that falls on land. `step` is the spacing in degrees of latitude. */
export function landDots(step = 0.42) {
  const lonStep = step / MID_LAT_COS
  const dots = []
  for (let lat = BOUNDS.north - step / 2; lat > BOUNDS.south; lat -= step) {
    for (let lon = BOUNDS.west + lonStep / 2; lon < BOUNDS.east; lon += lonStep) {
      if (isLand([lon, lat])) dots.push(project([lon, lat]))
    }
  }
  return dots
}

/** All dots as one SVG path (much lighter than thousands of <circle> elements). */
export function dotsPath(dots, r = 2.4) {
  return dots
    .map(([x, y]) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`)
    .join('')
}

/** A curved arc between two projected points, bowing upwards. */
export function arcPath([x1, y1], [x2, y2], bend = 0.3) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  // Perpendicular to the line, pointing up the screen.
  let nx = -dy
  let ny = dx
  if (ny > 0) {
    nx = -nx
    ny = -ny
  }
  const length = Math.hypot(nx, ny) || 1
  const distance = Math.hypot(dx, dy) * bend
  const cx = mx + (nx / length) * distance
  const cy = my + (ny / length) * distance
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
}
