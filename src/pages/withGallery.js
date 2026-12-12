/**
 * Gives text-only sections a photo from the page's gallery so long pages alternate
 * text and imagery. Each photo is used once; a page with a gallery block keeps its photos there.
 */
export function withGallery(page) {
  const blocks = page.blocks ?? []
  const used = new Set(blocks.flatMap((b) => (b.images ?? []).map((i) => i.src)))
  if (page.heroImage?.src) used.add(page.heroImage.src)
  const spare = (page.gallery ?? []).filter((img) => !used.has(img.src))
  if (blocks.some((b) => b.type === 'gallery')) return blocks

  const out = blocks
    .filter((b) => !(b.type === 'prose' && !b.content?.length && !b.images?.length))
    .map((b) => {
      const words = b.type === 'prose' ? b.content.reduce((n, c) => n + (c.text ?? '').length, 0) : 0
      if (b.type === 'prose' && !b.images?.length && words > 280 && spare.length) {
        return { ...b, images: [spare.shift()] }
      }
      return b
    })
  // Anything left over becomes a closing gallery.
  if (spare.length >= 2) out.push({ type: 'gallery', images: spare })
  return out
}
