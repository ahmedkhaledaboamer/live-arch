import useInView from '../../hooks/useInView'

/** Fades and slides its content up the first time it scrolls into view. `delay` is in ms. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView({ rootMargin: '0px 0px -60px 0px' })

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`reveal transition-[opacity,transform] duration-500 ease-lux ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
