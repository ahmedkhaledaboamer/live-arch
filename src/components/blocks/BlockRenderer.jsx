import { useMemo, useState } from 'react'
import Lightbox from '../ui/Lightbox'
import CardsBlock from './CardsBlock'
import FaqBlock from './FaqBlock'
import FeaturesBlock from './FeaturesBlock'
import GalleryBlock from './GalleryBlock'
import ListBlock from './ListBlock'
import ProseBlock from './ProseBlock'
import QuotesBlock from './QuotesBlock'

const components = {
  prose: ProseBlock,
  cards: CardsBlock,
  features: FeaturesBlock,
  gallery: GalleryBlock,
  list: ListBlock,
  faq: FaqBlock,
  quotes: QuotesBlock,
}

// Alternate light tones so neighbouring sections read as separate bands.
const tone = (block, i) => (block.type === 'features' || block.type === 'faq' || i % 2 === 1 ? 'bg-bone-2' : 'bg-bone')

/** Renders a page's content blocks, sharing one lightbox across all of their photos. */
export default function BlockRenderer({ blocks, skip = [] }) {
  const shown = blocks.filter((b) => components[b.type] && !skip.includes(b.type))

  const photos = useMemo(
    () =>
      shown
        .flatMap((b) => (b.type === 'gallery' || b.type === 'prose' ? b.images ?? [] : []))
        .filter((img, i, all) => all.findIndex((x) => x.src === img.src) === i),
    [shown],
  )
  const [open, setOpen] = useState(-1)
  const openImage = (image) => setOpen(photos.findIndex((p) => p.src === image.src))

  let proseIndex = 0
  return (
    <>
      {shown.map((block, i) => {
        const Block = components[block.type]
        const index = block.type === 'prose' ? proseIndex++ : i
        return (
          <section key={i} className={`${tone(block, i)} py-20 lg:py-28`}>
            <Block block={block} index={index} onOpenImage={openImage} />
          </section>
        )
      })}
      {open >= 0 && <Lightbox images={photos} index={open} onClose={() => setOpen(-1)} onChange={setOpen} />}
    </>
  )
}
