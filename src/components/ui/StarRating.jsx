import { Star } from 'lucide-react'

/** Row of gold stars. */
export default function StarRating({ value = 5, max = 5, className = '' }) {
  return (
    <div className={`flex gap-1 ${className}`} role="img" aria-label={`${value} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={`h-4 w-4 ${i < value ? 'fill-gold text-gold' : 'text-gold/40'}`}
        />
      ))}
    </div>
  )
}
