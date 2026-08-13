import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary: 'bg-navy-950 text-white hover:bg-navy-800',
  accent: 'bg-accent-600 text-white hover:bg-accent-500',
  outline:
    'border border-slate-300 bg-white text-slate-700 hover:border-navy-950 hover:text-navy-950',
  ghost: 'text-slate-600 hover:bg-slate-100 hover:text-navy-950',
  white: 'bg-white text-navy-950 hover:bg-slate-100',
}

const sizes = {
  sm: 'h-9 rounded-lg px-3 text-sm',
  md: 'h-11 rounded-xl px-5 text-sm',
  lg: 'h-12 rounded-xl px-6 text-base',
}

function Button({ variant = 'primary', size = 'md', to, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
