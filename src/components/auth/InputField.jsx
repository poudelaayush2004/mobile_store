import { useId } from 'react'

function InputField({
  label,
  error,
  hint,
  required = false,
  className = '',
  ...props
}) {
  const id = useId()

  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex items-baseline gap-0.5 text-sm font-medium text-neutral-900">
          <label htmlFor={id}>{label}</label>
          {required && (
            <span className="text-brand-700" aria-hidden="true">
              *
            </span>
          )}
        </div>
      )}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-neutral-900 placeholder:text-neutral-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-neutral-25 ${
          error
            ? 'border-error focus:border-error focus:ring-error-light'
            : 'border-neutral-100 focus:border-brand-700 focus:ring-neutral-50'
        }`}
        {...props}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default InputField
