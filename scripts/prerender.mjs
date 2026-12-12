// Writes a static HTML file for every page (dist/<path>/index.html), so each URL of the
// original site serves real content and its own title/description to search engines.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle in dist-ssr/).
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render, routes, site } = await import(pathToFileURL(ssrEntry).href)
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const abs = (p) => (p ? new URL(p, site.url).href : undefined)

function head(meta, url) {
  const title = meta?.seoTitle ?? 'Page not found - Live Arch'
  const description = meta?.description ?? site.description
  const image = abs(meta?.heroImage?.src ?? '/images/site/2025-10-home-theatre-design.webp')
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    meta && `<link rel="canonical" href="${abs(url)}" />`,
    `<meta property="og:site_name" content="${esc(site.legalName)}" />`,
    `<meta property="og:type" content="${meta?.type === 'post' ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    meta && `<meta property="og:url" content="${abs(url)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    meta?.heroImage?.src && `<link rel="preload" as="image" href="${meta.heroImage.src}" fetchpriority="high" />`,
    !meta && `<meta name="robots" content="noindex" />`,
  ]
  if (meta?.type === 'home') {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: site.legalName,
      url: site.url,
      logo: abs(site.logo.src),
      image,
      email: site.email,
      telephone: site.phones[0].label.replace(/\s/g, ''),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Dry Docks Warehouse 139B, Al Jadaf',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      sameAs: site.socials.map((s) => s.href),
    }
    tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.filter(Boolean).join('\n    ')
}

async function page(url, file) {
  const { html, meta } = await render(url)
  const out = template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head(meta, url))
    .replace('<!--app-->', html)
  const target = path.join(dist, file)
  await fs.mkdir(path.dirname(target), { recursive: true })
  await fs.writeFile(target, out)
}

for (const url of routes) await page(url, path.join(url, 'index.html'))
await page('/404-not-found/', '404.html')

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((u) => `  <url><loc>${abs(u)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`)

await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerendered ${routes.length} pages + 404, sitemap.xml, robots.txt`)
