import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

const isInternal = (href) => typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')

/** Router <Link> for internal paths, plain <a> for everything else (external, tel:, mailto:, #hash). */
const SmartLink = forwardRef(function SmartLink({ href, children, ...rest }, ref) {
  if (isInternal(href)) {
    return (
      <Link ref={ref} to={href} {...rest}>
        {children}
      </Link>
    )
  }
  const external = /^https?:/.test(href ?? '')
  return (
    <a ref={ref} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
})

export default SmartLink
