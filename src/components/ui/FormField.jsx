import { AlertCircle, ChevronDown } from 'lucide-react'

const fieldClass = (invalid) =>
  `w-full border-0 border-b bg-transparent px-0 py-3 text-[15px] text-ink placeholder:text-stone outline-none transition-colors duration-150 focus:outline-none focus:ring-0 ${
    invalid
      ? 'border-red-700 focus:border-red-700'
      : 'border-ink/20 hover:border-ink/40 focus:border-gold-deep'
  }`

/**
 * Labelled input, select or textarea with an inline error message.
 * `as`: 'input' | 'select' | 'textarea'. For select, pass `options` and `placeholder`.
 */
export default function FormField({
  id,
  label,
  as = 'input',
  error,
  optional = false,
  options = [],
  placeholder,
  className = '',
  value,
  ...rest
}) {
  const a11y = {
    id,
    name: id,
    value,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  }

  let control
  if (as === 'select') {
    control = (
      <div className="relative">
        <select
          {...a11y}
          {...rest}
          className={`${fieldClass(error)} cursor-pointer appearance-none pr-10 ${
            value ? 'text-ink' : 'text-stone'
          }`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-ink">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-dark"
        />
      </div>
    )
  } else if (as === 'textarea') {
    control = (
      <textarea
        {...a11y}
        rows={4}
        placeholder={placeholder}
        {...rest}
        className={`${fieldClass(error)} resize-none`}
      />
    )
  } else {
    control = <input {...a11y} placeholder={placeholder} {...rest} className={fieldClass(error)} />
  }

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-dark"
      >
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-stone">(optional)</span>}
      </label>
      {control}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-[12px] text-red-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}
