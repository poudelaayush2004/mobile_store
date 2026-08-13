import { Loader2 } from 'lucide-react'

const base =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary: 'bg-navy-950 text-white hover:bg-navy-800',
  accent: 'bg-accent-600 text-white hover:bg-accent-500',
}

const sizes = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

function FormButton({
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingText = 'Please wait…',
  type = 'submit',
  children,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`.trim()}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {loading ? loadingText : children}
    </button>
  )
}

export default FormButton
