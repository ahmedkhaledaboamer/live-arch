import sizes from '../../content/image-sizes.json'

/**
 * <img> that knows its intrinsic size (from scripts/download-images.mjs), so the browser
 * reserves space before it loads. Lazy by default; pass priority for above-the-fold images.
 */
export default function Img({ src, alt = '', priority = false, className = '', ...rest }) {
  if (!src) return null
  const [width, height] = sizes[src] ?? []
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchpriority: 'high' } : {})}
      className={className}
      {...rest}
    />
  )
}
