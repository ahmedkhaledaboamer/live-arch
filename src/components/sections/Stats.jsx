import { stats, statsBackground } from '../../data/home'
import useCountUp from '../../hooks/useCountUp'
import useInView from '../../hooks/useInView'

function CountUp({ to, start }) {
  const value = useCountUp(to, { start })
  return <>{value}</>
}

/** Column borders for the 2×2 (mobile) and 1×4 (desktop) layouts. */
const cellBorders = (i) =>
  [
    i % 2 === 1 ? 'border-l border-gold/25 pl-6' : 'pr-6',
    i >= 2 ? 'border-t border-gold/25 lg:border-t-0' : '',
    i === 2 ? 'lg:border-l lg:pl-8' : '',
    i === 0 ? 'lg:pl-0' : '',
  ].join(' ')

export default function Stats() {
  const [ref, inView] = useInView({ rootMargin: '0px 0px -40px 0px' })

  return (
    <section aria-label="Live Arch in numbers" className="relative overflow-hidden bg-ink text-bone">
      <img
        src={statsBackground}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-ink/70" />

      <dl ref={ref} className="container-site relative grid grid-cols-2 py-20 lg:grid-cols-4 lg:py-24">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`flex flex-col-reverse gap-3 py-6 lg:px-8 lg:py-0 ${cellBorders(i)}`}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bone/60">
              {stat.label}
            </dt>
            <dd className="font-serif font-light leading-none text-gold">
              {stat.text ? (
                <span className="block text-[28px] sm:text-4xl lg:pt-4 lg:text-[40px]">{stat.text}</span>
              ) : (
                <span className="text-6xl tabular-nums sm:text-7xl lg:text-[88px]">
                  <CountUp to={stat.value} start={inView} />
                  {stat.suffix}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
