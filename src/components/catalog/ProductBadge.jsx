const tone = (label) => {
  if (label === 'New') return 'bg-accent-600 text-white'
  if (label === 'Best Seller') return 'bg-navy-950 text-white'
  return 'bg-amber-500 text-white'
}

function ProductBadge({ label, className = '' }) {
  if (!label) return null
  return (
    <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${tone(label)} ${className}`}>
      {label}
    </span>
  )
}

export default ProductBadge