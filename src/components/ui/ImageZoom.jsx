import Img from './Img'
import SmartLink from './SmartLink'

/**
 * An image that zooms slightly on hover (and on keyboard focus when it is a link).
 * Pass `href` to make the whole tile a link; `children` render on top of the image.
 */
export default function ImageZoom({
  href,
  src,
  alt,
  zoom = 'group-hover:scale-[1.04] group-focus-visible:scale-[1.04]',
  className = '',
  imgClassName = '',
  priority,
  children,
  ...rest
}) {
  const Tag = href ? SmartLink : 'div'
  return (
    <Tag {...(href ? { href } : {})} className={`group relative overflow-hidden ${className}`} {...rest}>
      <Img
        src={src}
        alt={alt}
        priority={priority}
        className={`w-full object-cover transition-transform duration-300 ease-lux ${zoom} ${imgClassName}`}
      />
      {children}
    </Tag>
  )
}
