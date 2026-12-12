import Img from '../ui/Img'
import Reveal from '../ui/Reveal'
import BlockTitle from './BlockTitle'
import Rich from './Rich'

/**
 * Text section. One image → text beside the photo (sides alternate down the page);
 * several → text, then a row of photos; none → a centred reading column.
 */
export default function ProseBlock({ block, index, onOpenImage }) {
  const images = block.images ?? []
  const flip = index % 2 === 1

  if (images.length === 1) {
    return (
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className={flip ? 'lg:order-2' : ''}>
          <button type="button" onClick={() => onOpenImage?.(images[0])} className="group block w-full overflow-hidden" aria-label="Enlarge photo">
            <Img
              src={images[0].src}
              alt={images[0].alt}
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.04] lg:aspect-[4/5]"
            />
          </button>
        </Reveal>
        <Reveal delay={120}>
          <BlockTitle eyebrow={block.eyebrow} title={block.title} className="mb-8" />
          <Rich content={block.content} />
        </Reveal>
      </div>
    )
  }

  return (
    <div className="container-site">
      <Reveal className="mx-auto max-w-3xl">
        <BlockTitle eyebrow={block.eyebrow} title={block.title} className="mb-8" />
        <Rich content={block.content} />
      </Reveal>
      {images.length > 1 && (
        <div className={`mt-14 grid gap-4 ${images.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {images.map((image, i) => (
            <Reveal key={image.src} delay={i * 80}>
              <button type="button" onClick={() => onOpenImage?.(image)} className="group block w-full overflow-hidden" aria-label="Enlarge photo">
                <Img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.04]"
                />
              </button>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}
