import Img from '../ui/Img'
import Reveal from '../ui/Reveal'
import BlockTitle from './BlockTitle'

/** Photo grid; clicking a photo opens the page's lightbox. */
export default function GalleryBlock({ block, onOpenImage }) {
  const images = block.images ?? []
  return (
    <div className="container-site">
      <BlockTitle eyebrow={block.eyebrow ?? 'Gallery'} title={block.title} className="mb-12" />
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((image, i) => (
          <Reveal as="li" key={image.src} delay={(i % 3) * 70} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => onOpenImage?.(image)}
              aria-label={image.alt ? `Enlarge: ${image.alt}` : 'Enlarge photo'}
              className="focus-ring group block w-full overflow-hidden bg-ink"
            >
              <Img
                src={image.src}
                alt={image.alt}
                className="w-full object-cover transition-[transform,opacity] duration-700 ease-lux group-hover:scale-[1.04] group-hover:opacity-90"
              />
            </button>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
