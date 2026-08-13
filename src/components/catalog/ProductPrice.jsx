import { discountPercent } from '../../utils/productFilters'

function ProductPrice({ price, originalPrice, size = 'md', showDiscount = false }) {
  const big = size === 'lg' ? 'text-xl' : 'text-lg'
  const small = size === 'lg' ? 'text-sm' : 'text-sm'
  const discount = discountPercent({ price, originalPrice })

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className={`${big} font-bold text-navy-950`}>Rs. {Math.round(price).toLocaleString()}</span>
      {originalPrice && (
        <span className={`${small} text-slate-400 line-through`}>Rs. {Math.round(originalPrice).toLocaleString()}</span>
      )}
      {showDiscount && discount > 0 && (
        <span className="text-xs font-semibold text-red-500">-{discount}%</span>
      )}
    </div>
  )
}

export default ProductPrice