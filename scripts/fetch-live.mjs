// Fills the gaps in content/live-arch-full-content.md from the live site:
//  - accordion / FAQ answers (the export kept only the questions)
//  - the Home Cinema page (the export failed on it)
// Pages are cached in content/cache so the script can be re-run offline.
// Usage: node scripts/fetch-live.mjs [--refresh]

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const cacheDir = path.join(root, 'content/cache')
const refresh = process.argv.includes('--refresh')

const ACCORDION_PAGES = [
  'home-cinema-designers-in-dubai',
  'auditorium-acoustics',
  'wall-acoustics',
  'ceiling-acoustics',
  'stretch-ceiling',
  'silent-pods',
  'mlv-mass-loaded-vinyl',
]

async function getPage(slug) {
  const file = path.join(cacheDir, `${slug}.html`)
  if (!refresh) {
    try {
      return await fs.readFile(file, 'utf8')
    } catch {}
  }
  const res = await fetch(`https://live-arch.com/${slug}/`, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  if (!res.ok) throw new Error(`${slug}: HTTP ${res.status}`)
  const html = await res.text()
  await fs.mkdir(cacheDir, { recursive: true })
  await fs.writeFile(file, html)
  return html
}

const ENTITIES = { nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' }
export function toText(html) {
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (m, name) => ENTITIES[name] ?? m)
    .replace(/\s+/g, ' ')
    .trim()
}

function accordions(html) {
  const re =
    /<button[^>]*accordion-buttons[^>]*>([\s\S]*?)<\/button>[\s\S]*?<div class="accordion-body">([\s\S]*?)<\/div>\s*<\/div>/g
  const items = []
  let m
  while ((m = re.exec(html))) {
    const q = toText(m[1]).replace(/^\d+\.\s*/, '')
    const a = toText(m[2])
    if (q && a) items.push({ q, a })
  }
  return items
}

/** Home Cinema page → the same line format as the export file, a new section at each H2. */
function homeCinemaExport(html) {
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<div class="accordion-body">[\s\S]*?<\/div>/g, '') // answers come from accordions.json
  const start = body.indexOf('<h1')
  const end = body.indexOf('Do you Question')
  const main = body.slice(start, end > 0 ? end : undefined)

  const re = /<(h[1-6]|p|li)\b[^>]*>([\s\S]*?)<\/\1>|<img\b[^>]*?\ssrc="(https:\/\/live-arch\.com\/wp-content\/[^"]+)"[^>]*>/g
  const lines = ['########## PAGE: Home Cinema - Live Arch', 'URL: https://live-arch.com/home-cinema-designers-in-dubai/']
  let section = 0
  const newSection = () => lines.push(`--- Section ${++section} ---`)
  newSection()
  const seen = new Set()
  let m
  while ((m = re.exec(main))) {
    let line
    if (m[3]) line = `[IMG] ${m[3]}`
    else {
      const text = toText(m[2])
      if (!text) continue
      const tag = m[1]
      if (tag === 'h2' && section > 0 && lines.at(-1)?.startsWith('---') === false) newSection()
      line = tag === 'p' ? text : tag === 'li' ? `- ${text}` : `${tag.toUpperCase()}: ${text}`
    }
    if (seen.has(line)) continue
    seen.add(line)
    lines.push(line)
  }
  return lines.join('\n') + '\n'
}

const result = {}
for (const slug of ACCORDION_PAGES) {
  const html = await getPage(slug)
  result[`/${slug}/`] = accordions(html)
  console.log(`${slug.padEnd(34)} ${result[`/${slug}/`].length} answers`)
  if (slug === 'home-cinema-designers-in-dubai') {
    const target = path.join(root, 'content/home-cinema.md')
    const exists = await fs.access(target).then(() => true, () => false)
    // The saved copy is hand-tidied; only regenerate it on --refresh.
    if (!exists || refresh) await fs.writeFile(target, homeCinemaExport(html))
  }
}
await fs.writeFile(path.join(root, 'content/accordions.json'), JSON.stringify(result, null, 2))
console.log('wrote content/accordions.json and content/home-cinema.md')
