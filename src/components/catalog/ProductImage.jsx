import productImage from '../../data/productImage'

function ProductImage({ product, className = '' }) {
  return (
    <div className={`aspect-square w-full overflow-hidden bg-slate-50 p-6 ${className}`}>
      <img
        src={productImage(product)}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  )
}

export default ProductImage