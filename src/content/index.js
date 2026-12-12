// Access to the generated content (see scripts/import-content.mjs).
// The index (titles, paths, hero images) is bundled; each page's full body is a
// separate JSON chunk, loaded on demand and cached.
import index from './index.json'
import overrides from '../data/pageOverrides'

const loaders = import.meta.glob('./pages/*.json', { import: 'default' })
const cache = new Map()

const withOverrides = (page) => (overrides[page.id] ? { ...page, ...overrides[page.id] } : page)

export const pages = index.map(withOverrides)
const byPath = new Map(pages.map((p) => [p.path, p]))
const byId = new Map(pages.map((p) => [p.id, p]))

/** Paths are stored with a trailing slash, like the original WordPress site. */
export const normalizePath = (pathname) => (pathname.endsWith('/') ? pathname : `${pathname}/`)

export const getMeta = (pathname) => byPath.get(normalizePath(pathname)) ?? null
export const getMetaById = (id) => byId.get(id) ?? null
export const pagesOfType = (...types) => pages.filter((p) => types.includes(p.type))
export const pagesInGroup = (group) =>
  pages.filter((p) => p.group === group && p.type !== 'hub').sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

/** Loads a page's body. Resolves from cache when already loaded. */
export async function loadPage(id) {
  if (cache.has(id)) return cache.get(id)
  const load = loaders[`./pages/${id}.json`]
  if (!load) return null
  const page = withOverrides(await load())
  cache.set(id, page)
  return page
}

/** Synchronous read for pages already loaded (server render, hydration). */
export const getLoadedPage = (id) => cache.get(id) ?? null
