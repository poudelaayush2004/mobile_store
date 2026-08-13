import { motion } from 'framer-motion'

function AuthCard({
  title,
  subtitle,
  icon: Icon,
  children,
  className = '',
  footer,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
    >
      {title && (
        <header className="mb-6">
          {Icon && (
            <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-accent-50 text-accent-500">
              <Icon className="size-5" aria-hidden="true" />
            </span>
          )}
          <h1 className="text-2xl font-bold text-navy-950">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
        </header>
      )}

      <div className={className}>{children}</div>

      {footer && <div className="mt-6 border-t border-slate-100 pt-5">{footer}</div>}
    </motion.div>
  )
}

export default AuthCard