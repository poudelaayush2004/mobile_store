function DiscountBadge({ discount = 0 }) {
  if (!discount || discount <= 0) return null
  return (
    <span className="inline-flex items-center rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
      -{discount}%
    </span>
  )
}

export default DiscountBadge
