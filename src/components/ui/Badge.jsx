function Badge({ count = 0, className = '', ...props }) {
  if (!count || count <= 0) return null

  const label = count > 99 ? '99+' : String(count)

  return (
    <span
      className={`inline-flex min-w-5 items-center justify-center rounded-full bg-accent-600 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white ${className}`}
      {...props}
    >
      {label}
    </span>
  )
}

export default Badge
