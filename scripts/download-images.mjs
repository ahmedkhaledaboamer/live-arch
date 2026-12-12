// Downloads every image listed in content/images.json and saves an optimised copy in public/.
// For each image the full-size original is tried first, then the resized copy the old page used.
// Raw downloads are cached in .cache/images, so re-runs only fetch what's new.
// Usage: node scripts/download-images.mjs [--force]

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(await fs.readFile(path.join(root, 'content/images.json'), 'utf8'))
const cacheDir = path.join(root, '.cache/images')
const force = process.argv.includes('--force')
const MAX_WIDTH = 1920
const CONCURRENCY = 8

await fs.mkdir(cacheDir, { recursive: true })
await fs.mkdir(path.join(root, 'public/images/site'), { recursive: true })

const exists = (f) => fs.access(f).then(() => true, () => false)
const failed = []
let done = 0
let skipped = 0

async function fetchFirst(urls) {
  for (const url of urls) {
    const cached = path.join(cacheDir, encodeURIComponent(url))
    if (await exists(cached)) return fs.readFile(cached)
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
      if (!res.ok) continue
      const buf = Buffer.from(await res.arrayBuffer())
      await fs.writeFile(cached, buf)
      return buf
    } catch {
      // try the next candidate
    }
  }
  return null
}

async function processImage([local, urls]) {
  const out = path.join(root, 'public', local)
  if (!force && (await exists(out))) {
    skipped++
    return
  }
  const buf = await fetchFirst(urls)
  if (!buf) {
    failed.push(`${local} ← ${urls.join(' | ')}`)
    return
  }
  if (local.endsWith('.svg')) await fs.writeFile(out, buf)
  else {
    await sharp(buf, { failOn: 'none' })
      .rotate() // respect EXIF orientation (phone photos)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out)
  }
  done++
  if (done % 25 === 0) console.log(`  ${done} saved…`)
}

const queue = Object.entries(manifest)
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) await processImage(queue.shift())
  }),
)

// Width/height of every saved image, so pages can reserve space before images load.
const sizes = {}
for (const local of Object.keys(manifest)) {
  const file = path.join(root, 'public', local)
  if (!(await exists(file))) continue
  const { width, height } = await sharp(file).metadata()
  if (width && height) sizes[local] = [width, height]
}
await fs.writeFile(path.join(root, 'src/content/image-sizes.json'), JSON.stringify(sizes))

console.log(`saved ${done}, already present ${skipped}, failed ${failed.length}`)
if (failed.length) {
  console.log(failed.map((f) => `  ✗ ${f}`).join('\n'))
  process.exitCode = 1
}
