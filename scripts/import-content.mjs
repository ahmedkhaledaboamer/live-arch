// Turns the site export (content/*.md) into structured page data for the React app.
//
//   content/live-arch-full-content.md  ┐
//   content/home-cinema.md             ├─► src/content/index.json        (every page's meta, for menus/listings/SEO)
//   content/accordions.json            ┘   src/content/pages/<id>.json   (one file per page: hero + blocks)
//                                          content/images.json           (image manifest for download-images.mjs)
//                                          content/REPORT.md             (content problems worth fixing at the source)
//
// Usage: node scripts/import-content.mjs

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => fs.readFile(path.join(root, f), 'utf8')

const SITE = 'https://live-arch.com'
const WHATSAPP = '971522703144'

// ─── Site map knowledge: what each URL is and where it sits ───────────────────────────
const GROUPS = {
  residential: {
    hub: '/residential-amenities-in-dubai-uae/',
    pages: [
      '/home-cinema-designers-in-dubai/',
      '/home-gym-turnkey-in-dubai/',
      '/swimming-pool-construction-in-dubai/',
      '/jacuzzi-in-dubai/',
      '/sauna-steam-room-turnkey-project-in-duabi/',
      '/home-spa-turnkey-in-dubai/',
      '/steam-room/',
      '/luxury-home-amenities-kids-play-area-in-dubai/',
    ],
  },
  commercial: {
    hub: '/commercial-amenities/',
    pages: [
      '/flooring-solutions-in-dubai/',
      '/office-silent-pods-in-dubai/',
      '/podcast-rooms-designers-in-dubai/',
      '/gaming-centre-designers-in-dubai/',
      '/sports-turnkey-companies-in-dubai/',
      '/auditorium-turnkey-projects-designers-in-dubai/',
    ],
  },
  acoustics: {
    hub: '/acoustics-products-in-dubai/',
    pages: [
      '/auditorium-acoustics/',
      '/wall-acoustics/',
      '/ceiling-acoustics/',
      '/theater-acoustics/',
      '/pet-acoustic-panels/',
      '/stretch-ceiling/',
      '/silent-pods/',
      '/mlv-mass-loaded-vinyl/',
    ],
  },
  brands: {
    hub: null,
    pages: ['/kef-speakers-in-dubai/', '/waterfall-audio-in-dubai/', '/genelec-suppliers-in-dubai/'],
  },
  laad: { hub: null, pages: ['/architectural-fitout-design-consultancy-in-dubai/'] },
}

const SPECIAL = {
  '/': 'home',
  '/about-us/': 'about',
  '/projects/': 'projects',
  '/blog/': 'blog',
  '/contact/': 'contact',
}

// Short names for menus and cards; the export's page names are inconsistent.
const NAV_LABELS = {
  '/residential-amenities-in-dubai-uae/': 'Residential Amenities',
  '/commercial-amenities/': 'Commercial Amenities',
  '/acoustics-products-in-dubai/': 'Acoustics Products',
  '/home-cinema-designers-in-dubai/': 'Home Cinema',
  '/home-gym-turnkey-in-dubai/': 'Home Gym',
  '/swimming-pool-construction-in-dubai/': 'Swimming Pool',
  '/jacuzzi-in-dubai/': 'Jacuzzi & Hot Bath',
  '/sauna-steam-room-turnkey-project-in-duabi/': 'Sauna',
  '/home-spa-turnkey-in-dubai/': 'Home Spa',
  '/steam-room/': 'Steam Room',
  '/luxury-home-amenities-kids-play-area-in-dubai/': 'Kids Play Area',
  '/flooring-solutions-in-dubai/': 'Flooring Solutions',
  '/office-silent-pods-in-dubai/': 'Office Silent Pods',
  '/podcast-rooms-designers-in-dubai/': 'Podcast Rooms',
  '/gaming-centre-designers-in-dubai/': 'Gaming Centre',
  '/sports-turnkey-companies-in-dubai/': 'Sports Turnkey',
  '/auditorium-turnkey-projects-designers-in-dubai/': 'Auditorium Turnkey',
  '/kef-speakers-in-dubai/': 'KEF',
  '/waterfall-audio-in-dubai/': 'Waterfall Audio',
  '/genelec-suppliers-in-dubai/': 'Genelec',
  '/auditorium-acoustics/': 'Auditorium Acoustics',
  '/wall-acoustics/': 'Wall Acoustics',
  '/ceiling-acoustics/': 'Ceiling Acoustics',
  '/theater-acoustics/': 'Theater Acoustics',
  '/pet-acoustic-panels/': 'PET Acoustic Panels',
  '/stretch-ceiling/': 'Stretch Ceiling',
  '/silent-pods/': 'Silent Pods',
  '/mlv-mass-loaded-vinyl/': 'MLV (Mass Loaded Vinyl)',
  '/architectural-fitout-design-consultancy-in-dubai/': 'LAAD — Architecture & Design',
}

// ─── Text clean-up ────────────────────────────────────────────────────────────────────
// Spelling fixes applied everywhere (whole words only).
const TYPOS = [
  [/\bAmenites\b/g, 'Amenities'],
  [/\bAMENITES\b/g, 'AMENITIES'],
  [/\bAMINETIES\b/g, 'AMENITIES'],
  [/\baminites\b/g, 'amenities'],
  [/\bLuxur Amenities\b/g, 'Luxury Amenities'],
  [/\bLuxury Amenite\b/g, 'Luxury Amenities'],
  [/\bDIFFRENT\b/g, 'DIFFERENT'],
  [/\bDiffrent\b/g, 'Different'],
  [/\bSTRECH CELING\b/g, 'STRETCH CEILING'],
  [/\bHEATOR\b/g, 'HEATER'],
  [/\bLove grove\b/g, 'Lovegrove'],
  [/\bBEARCH\b/g, 'BEACH'],
  [/\bJUMERIAH\b/g, 'JUMEIRAH'],
  [/\bJumeriah\b/g, 'Jumeirah'],
  [/\bPergolla\b/g, 'Pergola'],
  [/\bAbudhabi\b/g, 'Abu Dhabi'],
  [/\bEQUIPMENTS\b/g, 'EQUIPMENT'],
  [/\bover over\b/g, 'over'],
  [/\btabl when\b/g, 'table when'],
  [/\bnotoptional\b/g, 'not optional'],
  [/\bAesthetics with Interior Flaire\b/g, 'Aesthetics with Interior Flair'],
  [/\bDiscover the Art Interior\b/g, 'Discover the Art of Interior'],
]

// Words kept in capitals when an ALL-CAPS heading is converted to Title Case.
const ACRONYMS = new Set(['WPC', 'MLV', 'PET', 'LVT', 'SPC', 'AV', 'UAE', 'GCC', 'KEF', 'LAAD', 'ADNOC', 'GEMS', 'BOQ', 'HD', 'IP', 'LED', 'GCL', 'II', 'XT', 'XT1', 'XT2', 'EVO', 'LR', 'MIE', 'HFM-200X', 'HF2-250X', 'HF3-500X', 'NRC', 'STC', 'C.A.D.', 'FAQ'])
const SMALL = new Set(['a', 'an', 'and', 'or', 'the', 'of', 'in', 'on', 'for', 'to', 'by', 'with', 'at', 'is', 'from'])

function fixText(text) {
  let t = text.replace(/​/g, '').replace(/\s+/g, ' ').trim()
  for (const [re, to] of TYPOS) t = t.replace(re, to)
  return t
}

function titleCase(text) {
  if (/[a-z]/.test(text) || text.length < 3) return text
  return text
    .split(' ')
    .map((word, i) => {
      const bare = word.replace(/[?:!,.()]/g, '')
      if (ACRONYMS.has(bare) || /^EJ\d+$/.test(bare) || /\d/.test(bare)) return word
      const lower = word.toLowerCase()
      if (i > 0 && SMALL.has(lower)) return lower
      return lower.replace(/(^|[-(/])([a-z])/g, (_, p, c) => p + c.toUpperCase())
    })
    .join(' ')
}

const cleanHeading = (t) => titleCase(fixText(t)).replace(/^(\d+)\.\s*(?=\S)/, '$1. ').replace(/\s*\?\s*$/, '?')

// Leftovers of the old WordPress theme and template text that must not be published.
const JUNK_TEXT = [
  /^Nemo design enim/i,
  /^Contractin investor:/i,
  /^Contructing date:/i,
  /^Category: DiscoverArt/i,
  /^Value: \$/i,
  /^Live Arch – Wellness & Luxury Amenities$/i,
  /^Some of actual installations$/i,
]
const JUNK_HEADINGS = [/^0k$/i, /^Review$/i, /^Las vegas Gallery$/i, /^Washington Gallery$/i, /^Unleash Your Creativity with Interior Inspiration$/i, /^About Us$/i]
const JUNK_IMAGES = [/^https:\/\/live-arch\.com\/?$/, /shape-1-1-2\.png$/, /\/txt-1(-\d+)*(-\d+x\d+)?\.png$/, /^data:/]
const CTA_HEADING = /^Do you (have )?Question/i

// ─── Parsing the export format ────────────────────────────────────────────────────────
function parsePages(source) {
  const pages = []
  let page = null
  let section = null
  let isPost = false
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('# ')) continue
    if (line.startsWith('==================== BLOG POSTS')) {
      isPost = true
      continue
    }
    let m
    if ((m = line.match(/^#{10} PAGE: (.*)$/))) {
      page = { seoTitle: m[1].trim(), url: '', sections: [], isPost }
      pages.push(page)
      section = null
      continue
    }
    if (line.startsWith('##########')) {
      page = null // GLOBAL header/footer blocks are curated by hand in src/data
      continue
    }
    if (!page) continue
    if ((m = line.match(/^URL: (.*)$/))) {
      page.url = m[1].trim()
      continue
    }
    if (/^--- Section \d+ ---$/.test(line)) {
      section = []
      page.sections.push(section)
      continue
    }
    if (!section) {
      section = []
      page.sections.push(section)
    }
    section.push(parseLine(line))
  }
  return pages
}

function parseLine(line) {
  let m
  if ((m = line.match(/^H([1-6]): (.*)$/))) return { t: 'h', level: Number(m[1]), text: m[2].trim() }
  if ((m = line.match(/^\[IMG\] (\S*)(?: \| alt: (.*))?$/))) return { t: 'img', src: m[1], alt: (m[2] ?? '').replace(/​/g, '').trim() }
  if ((m = line.match(/^\[BTN\] (.*?)(?: -> (\S+))?$/))) return { t: 'btn', label: m[1].trim(), href: m[2] ?? null }
  if (line.startsWith('[MEDIA]')) return { t: 'skip' }
  if ((m = line.match(/^- (.*)$/))) return { t: 'li', text: m[1] }
  if ((m = line.match(/^\[(.*)\]$/))) return { t: 'p', text: m[1] }
  return { t: 'p', text: line }
}

// ─── Images ───────────────────────────────────────────────────────────────────────────
const images = new Map() // local path → { candidates:Set<url> }

/** Local path for a remote image, preferring the full-size original over WordPress' resized copies. */
function localImage(url) {
  if (!url || JUNK_IMAGES.some((re) => re.test(url))) return null
  if (!url.startsWith(`${SITE}/wp-content/uploads/`)) return null
  const rel = url.slice(`${SITE}/wp-content/uploads/`.length)
  const ext = path.extname(rel).toLowerCase()
  const sized = /-\d{2,4}x\d{2,4}(?=\.\w+$)/
  const original = url.replace(sized, '').replace(/-scaled(?=\.\w+$)/, '-scaled')
  const base = rel
    .replace(sized, '')
    .replace(/^elementor\/thumbs\//, '')
    .replace(ext, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
  const local = `/images/site/${base}${ext === '.svg' ? '.svg' : '.webp'}`
  const entry = images.get(local) ?? { candidates: new Set() }
  entry.candidates.add(original)
  entry.candidates.add(url)
  images.set(local, entry)
  return local
}

// ─── Building blocks from a section ───────────────────────────────────────────────────
const report = { links: [], images: [], notes: [] }

function normalize(t) {
  return t.toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

function linkFor(btn, context, knownPaths, page) {
  const { href, label } = btn
  if (!href) return null
  if (/wa\.me|\?text=/.test(href)) {
    const text = encodeURIComponent(`Hi, I am interested in the ${context}`)
    return { href: `https://wa.me/${WHATSAPP}?text=${text}`, label: 'Enquire on WhatsApp', external: true }
  }
  if (href.startsWith(SITE)) {
    const p = new URL(href).pathname
    const target = p.endsWith('/') ? p : `${p}/`
    if (knownPaths.has(target)) return { href: target, label: /know more|explore/i.test(label) ? 'Explore' : label }
    report.links.push(`${page.path} → "${label}" points to ${href}, which is not in the export (link removed)`)
    return null
  }
  return { href, label, external: true }
}

/**
 * Splits paragraphs whose title lost its line break, e.g.
 * "Acoustic Room DesignWe shaped…" → { title: 'Acoustic Room Design', text: 'We shaped…' }
 */
function splitGluedTitle(text) {
  const colon = text.match(/^([^.:]{3,60}):(?=\S)(.{20,})$/)
  if (colon && colon[1].split(' ').length <= 8) return { title: colon[1].trim(), text: colon[2].trim() }
  const glued = text.match(/^([A-Z][^.!?]{2,70}?[a-z)])([A-Z][a-z]+[ -].{20,})$/)
  if (glued && looksLikeTitle(glued[1])) return { title: glued[1].trim(), text: glued[2].trim() }
  return { text }
}

/** Title Case words, ≤10 of them, last one a real word (so "KEF’s HiFi" is not split into "KEF’s Hi" + "Fi"). */
function looksLikeTitle(t) {
  const words = t.trim().split(/\s+/)
  if (words.length > 10 || words.at(-1).replace(/\W/g, '').length < 4) return false
  const capitalised = words.filter((w) => /^[A-Z0-9&(]/.test(w)).length
  return capitalised / words.length >= 0.6
}

/** "Location: Yas Acres, Abu DhabiProject Type: …Status: …" → list of facts */
function splitFacts(text) {
  const parts = text.split(/(?<=[a-z])(?=[A-Z][a-zA-Z ]{2,20}: )/)
  if (parts.length < 2 || !parts.every((p) => /^[A-Z][a-zA-Z ]{2,20}: ./.test(p))) return null
  return parts.map((p) => {
    const [title, ...rest] = p.split(': ')
    return { title: title.trim(), text: rest.join(': ').trim() }
  })
}

function prepareItems(section, page, accordion) {
  const out = []
  for (let i = 0; i < section.length; i++) {
    const item = section[i]
    if (item.t === 'skip') continue
    if (item.t === 'img') {
      const src = localImage(item.src)
      if (!src) continue
      out.push({ t: 'img', src, alt: fixText(item.alt) })
      continue
    }
    if (item.t === 'h') {
      const text = fixText(item.text)
      if (JUNK_HEADINGS.some((re) => re.test(text))) continue
      // Accordion: a heading immediately repeated as a button, or a heading matching a recovered answer.
      const next = section[i + 1]
      const answer = accordion.find((a) => normalize(fixText(a.q)) === normalize(text))
      const repeated = next?.t === 'btn' && normalize(fixText(next.label)) === normalize(text)
      if (answer || repeated) {
        if (repeated) i++
        if (answer) out.push({ t: 'qa', q: cleanHeading(answer.q), a: fixText(answer.a) })
        else report.notes.push(`${page.path}: accordion "${text}" has no answer (dropped)`)
        continue
      }
      out.push({ t: 'h', level: item.level, text: cleanHeading(text) })
      continue
    }
    if (item.t === 'p' || item.t === 'li') {
      const text = fixText(item.text).replace(/^\.\s+/, '').replace(/\s*mattis, pulvinar dapibus leo\.$/, '')
      if (!text || JUNK_TEXT.some((re) => re.test(text))) continue
      if (item.t === 'p') {
        const facts = splitFacts(text)
        if (facts) {
          facts.forEach((f) => out.push({ t: 'li', ...f }))
          continue
        }
      }
      const split = page.type === 'post' ? { text } : splitGluedTitle(text)
      out.push({ t: item.t, ...split })
      continue
    }
    if (item.t === 'btn') out.push({ t: 'btn', label: fixText(item.label), href: item.href })
  }
  return out
}

const isHeading = (it, min = 1) => it?.t === 'h' && it.level >= min

/** Card = [img] heading [code-heading] [p…] [btn] — starts at an image followed by a heading, or a heading followed by a link. */
function cardAt(items, i) {
  const a = items[i]
  const b = items[i + 1]
  if (a?.t === 'img' && isHeading(b)) return true
  if (isHeading(a) && b?.t === 'btn' && b.href) return true
  return false
}

function readCard(items, i, ctx) {
  const card = { image: null, title: '', subtitle: '', text: [], link: null }
  if (items[i].t === 'img') card.image = { src: items[i].src, alt: items[i].alt }, i++
  card.title = items[i].text
  i++
  if (isHeading(items[i]) && /^[A-Z]{2}\d{3}$/.test(items[i].text)) card.subtitle = items[i++].text
  while (items[i] && (items[i].t === 'p' || items[i].t === 'li') && !cardAt(items, i)) card.text.push(items[i++].text)
  if (items[i]?.t === 'btn') card.link = linkFor(items[i++], card.title, ctx.knownPaths, ctx.page)
  if (card.image && !card.image.alt) card.image.alt = card.title
  return [card, i]
}

/** Splits one section into a sequence of blocks. */
function sectionToBlocks(items, ctx) {
  // A section made only of headings is a set of labels (e.g. PET panel types).
  if (items.length >= 2 && items.every((it) => it.t === 'h') && ctx.page.type !== 'post') {
    return [{ type: 'list', variant: 'tags', items: items.map((it) => ({ text: it.text })) }]
  }
  const blocks = []
  let prose = []
  const flush = () => {
    if (prose.length) blocks.push(proseBlock(prose))
    prose = []
  }
  /** Pops a trailing heading off the prose run, to title the block that follows it. */
  const takeTitle = () => (isHeading(prose.at(-1)) ? prose.pop().text : undefined)

  for (let i = 0; i < items.length; ) {
    const it = items[i]

    // FAQ answers
    if (it.t === 'qa') {
      flush()
      const faq = []
      while (items[i]?.t === 'qa') faq.push({ q: items[i].q, a: items[i++].a })
      blocks.push({ type: 'faq', items: faq })
      continue
    }

    // Cards
    if (ctx.page.type !== 'post' && cardAt(items, i)) {
      const cards = []
      let j = i
      while (j < items.length && cardAt(items, j)) {
        const [card, next] = readCard(items, j, ctx)
        cards.push(card)
        j = next
      }
      if (cards.length >= 2) {
        const title = takeTitle()
        flush()
        const variant = cards.some((c) => c.subtitle)
          ? 'swatch'
          : cards.some((c) => c.link?.external)
            ? 'product'
            : cards.some((c) => c.link)
              ? 'link'
              : cards.every((c) => c.image)
                ? 'feature'
                : 'feature'
        blocks.push({ type: 'cards', variant, title, items: cards })
        i = j
        continue
      }
    }

    // Image runs → gallery
    if (it.t === 'img' && items[i + 1]?.t === 'img') {
      const run = []
      while (items[i]?.t === 'img') run.push({ src: items[i].src, alt: items[i++].alt })
      if (prose.some((p) => p.t !== 'img') || blocks.length) {
        flush()
      }
      blocks.push({ type: 'gallery', images: run })
      continue
    }

    // Features: ≥2 × (small heading + paragraphs)  or  ≥2 titled paragraphs
    if (ctx.page.type !== 'post' && isHeading(it, 3) && (items[i + 1]?.t === 'p' || items[i + 1]?.t === 'li')) {
      const feats = []
      let j = i
      while (isHeading(items[j], 3) && (items[j + 1]?.t === 'p' || items[j + 1]?.t === 'li')) {
        const f = { title: items[j].text, text: [], list: [] }
        j++
        while (items[j] && (items[j].t === 'p' || items[j].t === 'li') && !items[j].title) {
          if (items[j].t === 'li') f.list.push(items[j].text)
          else f.text.push(items[j].text)
          j++
        }
        feats.push(f)
      }
      if (feats.length >= 2) {
        const title = takeTitle()
        flush()
        blocks.push({ type: 'features', title, items: feats })
        i = j
        continue
      }
    }
    if (ctx.page.type !== 'post' && it.t === 'p' && it.title && items[i + 1]?.title) {
      const title = takeTitle()
      flush()
      const feats = []
      while (items[i]?.t === 'p' && items[i].title) feats.push({ title: items[i].title, text: [items[i++].text], list: [] })
      blocks.push({ type: 'features', title, items: feats })
      continue
    }

    // Long bullet lists on their own
    if (it.t === 'li' && !prose.some((p) => p.t === 'p')) {
      let j = i
      const list = []
      while (items[j]?.t === 'li') list.push({ title: items[j].title, text: items[j++].text })
      if (list.length >= 8 || (j >= items.length && list.length >= 3 && !prose.length)) {
        const title = takeTitle()
        flush()
        blocks.push({ type: 'list', title, items: list })
        i = j
        continue
      }
    }

    if (it.t === 'btn') {
      i++
      continue // stray buttons (contact CTAs etc.) are replaced by the site-wide CTA
    }
    prose.push(it)
    i++
  }
  flush()
  return blocks
}

function proseBlock(items) {
  const block = { type: 'prose', eyebrow: undefined, title: undefined, content: [], images: [] }
  let rest = items
  // Two headings in a row: the first is a label, the second the title (brand pages).
  if (isHeading(rest[0]) && isHeading(rest[1]) && rest[0].level === rest[1].level && rest[0].level <= 2) {
    block.eyebrow = rest[0].text
    block.title = rest[1].text
    rest = rest.slice(2)
  } else if (isHeading(rest[0]) && rest[0].level <= 3) {
    block.title = rest[0].text
    rest = rest.slice(1)
  }
  for (const it of rest) {
    if (it.t === 'img') block.images.push({ src: it.src, alt: it.alt })
    else if (it.t === 'li') {
      const last = block.content.at(-1)
      if (last?.type === 'ul') last.items.push({ title: it.title, text: it.text })
      else block.content.push({ type: 'ul', items: [{ title: it.title, text: it.text }] })
    } else if (it.t === 'h') block.content.push({ type: 'h', level: it.level, text: it.text })
    else if (it.t === 'p') block.content.push({ type: 'p', title: it.title, text: it.text })
  }
  return block
}

/** Page-level tidy: drop empties, give lone headings to the next block, merge neighbours of the same kind. */
function tidyBlocks(blocks) {
  const out = []
  let pendingTitle
  const seenTitles = new Set()
  for (const b of blocks) {
    for (const t of [b.title, ...(b.items ?? []).map((x) => x.title)]) if (t) seenTitles.add(normalize(t))
  }
  for (const b of blocks) {
    const empty = b.type === 'prose' && !b.content.length && !b.images.length
    if (empty) {
      const repeat = b.title && [...out.flatMap((o) => (o.items ?? []).map((x) => x.title))].some((t) => t && normalize(t) === normalize(b.title))
      if (b.title && !repeat) pendingTitle = b.eyebrow ? { eyebrow: b.eyebrow, title: b.title } : { title: b.title }
      continue
    }
    if (pendingTitle && !b.title) Object.assign(b, pendingTitle)
    pendingTitle = undefined

    const prev = out.at(-1)
    const mergeable =
      prev &&
      prev.type === b.type &&
      !b.title &&
      ((b.type === 'cards' && prev.variant === b.variant) ||
        (b.type === 'list' && prev.variant === b.variant) ||
        b.type === 'gallery' ||
        b.type === 'features' ||
        b.type === 'faq')
    if (mergeable) {
      if (b.type === 'gallery') prev.images.push(...b.images)
      else prev.items.push(...b.items)
      continue
    }
    // Named quotes ("Mehmet: “…”") are testimonials.
    if (b.type === 'features' && b.items.every((f) => /^[“"]/.test(f.text[0] ?? ''))) {
      b.type = 'quotes'
      b.items = b.items.map((f) => ({ name: f.title, quote: f.text.join(' ').replace(/^[“"]\s*|\s*[”"]$/g, '') }))
    }
    // A prose block that is only images reads better as a gallery.
    if (b.type === 'prose' && !b.content.length && b.images.length > 1) {
      out.push({ type: 'gallery', title: b.title, images: b.images })
      continue
    }
    out.push(b)
  }
  // Remove duplicate images inside galleries.
  for (const b of out) {
    if (b.type === 'gallery') {
      const seen = new Set()
      b.images = b.images.filter((im) => !seen.has(im.src) && seen.add(im.src))
    }
  }
  return out
}

// ─── Page assembly ────────────────────────────────────────────────────────────────────
function classify(p) {
  if (SPECIAL[p]) return { type: SPECIAL[p] }
  if (p.startsWith('/tp-portfolios/')) return { type: 'project' }
  for (const [group, g] of Object.entries(GROUPS)) {
    if (g.hub === p) return { type: 'hub', group }
    if (g.pages.includes(p)) return { type: group === 'brands' ? 'brand' : 'service', group, parent: g.hub, order: g.pages.indexOf(p) }
  }
  return { type: 'post' }
}

function idFor(p) {
  if (p === '/') return 'home'
  return p.replace(/^\/(tp-portfolios\/)?|\/$/g, '')
}

function excerptOf(blocks, length = 158) {
  for (const b of blocks) {
    const p = b.type === 'prose' && b.content.find((c) => c.type === 'p' && c.text.length > 80)
    if (p) {
      const t = p.text
      if (t.length <= length) return t
      return t.slice(0, t.lastIndexOf(' ', length - 1)).replace(/[,;:—–-]$/, '') + '…'
    }
  }
  return ''
}

function buildPage(raw, ctx) {
  const p = new URL(raw.url).pathname
  const info = classify(p)
  const page = {
    id: idFor(p),
    path: p,
    ...info,
    seoTitle: fixText(raw.seoTitle.replace(/^wimming/, 'Swimming')),
  }
  const name = page.seoTitle.replace(/\s*-\s*Live Arch$/, '')
  const accordion = ctx.accordions[p] ?? []

  const sections = raw.sections
    .map((s) => prepareItems(s, page, accordion))
    .filter((items) => !items.some((it) => it.t === 'h' && CTA_HEADING.test(it.text)))

  // Hero: the page's H1 (or first heading near the top), and the first image near the top.
  const flat = sections.flat()
  const h1 = flat.find((it) => it.t === 'h' && it.level === 1)
  const firstHeading = sections.slice(0, 2).flat().find((it) => it.t === 'h')
  const postHeading = page.type === 'post' ? sections[0]?.find((it) => it.t === 'h' && it.level <= 3) : null
  const heroHeading =
    postHeading ??
    (h1 && sections.slice(0, 2).flat().includes(h1) ? h1 : page.type === 'project' || page.type === 'post' ? null : firstHeading)
  const title = NAV_LABELS[p] && page.type !== 'hub' && page.type !== 'service' ? name : heroHeading?.text ?? name
  const heroImage = sections.slice(0, 2).flat().find((it) => it.t === 'img')

  page.title =
    page.type === 'project' ? cleanHeading(name) : page.type === 'post' ? (postHeading?.text ?? cleanHeading(name)) : title
  page.name = NAV_LABELS[p] ?? cleanHeading(name)
  page.heroImage = heroImage ? { src: heroImage.src, alt: heroImage.alt || page.title } : null

  // Remove what the hero now shows: the hero image, and headings that repeat the title.
  const titleKey = normalize(page.title)
  const nameKey = normalize(name)
  const cleaned = sections.map((items) =>
    items.filter((it) => {
      if (it === heroImage) return false
      if (it === heroHeading) return false
      if (it.t === 'h' && [titleKey, nameKey].includes(normalize(it.text))) return false
      return true
    }),
  )

  const blockCtx = { ...ctx, page }
  page.blocks = tidyBlocks(cleaned.flatMap((items) => sectionToBlocks(items, blockCtx)))
  page.description = excerptOf(page.blocks)
  page.gallery = [page.heroImage, ...page.blocks.flatMap((b) => (b.type === 'gallery' || b.type === 'prose' ? b.images : []))]
    .filter(Boolean)
    .slice(0, 12)

  if (!page.heroImage) report.images.push(`${p}: no hero image`)
  return page
}

// ─── Run ──────────────────────────────────────────────────────────────────────────────
const source = (await read('content/live-arch-full-content.md')) + '\n' + (await read('content/home-cinema.md'))
const accordions = JSON.parse(await read('content/accordions.json'))
const rawPages = parsePages(source).filter((p) => p.url)

// Home Cinema sits in the menu right after the residential hub.
const knownPaths = new Set(rawPages.map((p) => new URL(p.url).pathname))
const pages = rawPages.map((raw) => buildPage(raw, { accordions, knownPaths }))

// Content problems worth fixing in the copy itself (we don't rewrite client text silently).
const dupes = new Map()
for (const page of pages) {
  for (const b of page.blocks) {
    for (const c of b.content ?? []) {
      if (c.type !== 'p' || c.text.length < 200) continue
      const key = c.text.slice(0, 120)
      dupes.set(key, [...(dupes.get(key) ?? []), page.path])
    }
  }
}
for (const [key, paths] of dupes) {
  const unique = [...new Set(paths)]
  if (unique.length > 1) report.notes.push(`Same paragraph on ${unique.join(', ')}: "${key}…"`)
}

const outDir = path.join(root, 'src/content')
await fs.rm(path.join(outDir, 'pages'), { recursive: true, force: true })
await fs.mkdir(path.join(outDir, 'pages'), { recursive: true })
for (const page of pages) {
  await fs.writeFile(path.join(outDir, 'pages', `${page.id}.json`), JSON.stringify(page, null, 1))
}
const index = pages.map(({ blocks, gallery, ...meta }) => meta)
await fs.writeFile(path.join(outDir, 'index.json'), JSON.stringify(index, null, 1))

const manifest = Object.fromEntries([...images].map(([local, e]) => [local, [...e.candidates]]))
await fs.writeFile(path.join(root, 'content/images.json'), JSON.stringify(manifest, null, 1))

const md = [
  '# Content report',
  '',
  'Generated by `scripts/import-content.mjs`. These are problems in the source copy; fix them in the CMS/export and re-run the import.',
  '',
  '## Links removed (target page not in the export)',
  ...report.links.map((l) => `- ${l}`),
  '',
  '## Images',
  ...report.images.map((l) => `- ${l}`),
  '',
  '## Other notes',
  ...report.notes.map((l) => `- ${l}`),
  '',
]
await fs.writeFile(path.join(root, 'content/REPORT.md'), md.join('\n'))

const counts = pages.reduce((acc, p) => ((acc[p.type] = (acc[p.type] ?? 0) + 1), acc), {})
console.log(`${pages.length} pages`, counts, `${images.size} images`)
