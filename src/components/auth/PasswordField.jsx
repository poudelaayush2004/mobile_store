import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function PasswordField({
  label,
  error,
  hint,
  required = false,
  className = '',
  autoComplete,
  ...props
}) {
  const id = useId()
  const [visible, setVisible] = useState(false)

  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex items-baseline gap-0.5 text-sm font-medium text-navy-950">
          <label htmlFor={id}>{label}</label>
          {required && (
            <span className="text-accent-500" aria-hidden="true">
              *
            </span>
          )}
        </div>
      )}
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`h-11 w-full rounded-xl border bg-white py-2.5 pl-3.5 pr-11 text-sm text-navy-950 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-slate-50 ${
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
              : 'border-slate-300 focus:border-accent-500 focus:ring-accent-100'
          }`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 transition-colors hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
        >
          {visible ? (
            <EyeOff className="size-4.5" aria-hidden="true" />
          ) : (
            <Eye className="size-4.5" aria-hidden="true" />
          )}
        </button>
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default PasswordField
