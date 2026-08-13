import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PackageX } from 'lucide-react'

import products from '../../data/products'
import categories from '../../data/categories'
import enrichProduct from '../../data/productDetails'
import useCartStore from '../../store/cartStore'
import useWishlistStore from '../../store/wishlistStore'

import ProductGallery from '../../components/product-detail/ProductGallery'
import ProductInfo from '../../components/product-detail/ProductInfo'
import ProductDescription from '../../components/product-detail/ProductDescription'
import ProductSpecifications from '../../components/product-detail/ProductSpecifications'
import RelatedProducts from '../../components/product-detail/RelatedProducts'

const TABS = [
  { key: 'description', label: 'Description' },
  { key: 'specs', label: 'Specifications' },
]

function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-24 text-center"
    >
      <PackageX className="size-14 text-slate-300" aria-hidden="true" />
      <h1 className="mt-5 text-2xl font-bold text-navy-950">Product not found</h1>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
        The product you're looking for doesn't exist or may have been removed.
      </p>
      <Link
        to="/products"
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-navy-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-600"
      >
        Back to Products
      </Link>
    </motion.div>
  )
}

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const product = useMemo(() => products.find((p) => p.id === Number(id)), [id])
  const enriched = useMemo(() => (product ? enrichProduct(product) : null), [product])

  const categoryName = useMemo(() => {
    const found = categories.find((c) => c.id === product?.category)
    return found?.name ?? product?.category ?? 'Products'
  }, [product])

  const [selectedColor, setSelectedColor] = useState(enriched?.colors?.[0]?.name ?? null)
  const [selectedStorage, setSelectedStorage] = useState(enriched?.storage?.[0] ?? null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [galleryIndex, setGalleryIndex] = useState(0)

  const addToCart = useCartStore((state) => state.addItem)
  const wishlisted = useWishlistStore((state) => state.isWishlisted(product?.id))
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)

  // Reset selections when navigating between products (React Router reuses the component).
  useEffect(() => {
    if (!enriched) return
    setSelectedColor(enriched.colors?.[0]?.name ?? null)
    setSelectedStorage(enriched.storage?.[0] ?? null)
    setQuantity(1)
    setActiveTab('description')
    setGalleryIndex(0)
  }, [product?.id, enriched])

  if (!product || !enriched) {
    return (
      <main className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NotFound />
        </div>
      </main>
    )
  }

  const handleAddToCart = () => {
    if (!product.inStock) return
    addToCart(product, quantity)
  }

  const handleBuyNow = () => {
    try {
      sessionStorage.setItem('checkout_preview', JSON.stringify({
        id: product.id,
        name: product.name,
        color: selectedColor,
        storage: selectedStorage,
        quantity,
      }))
    } catch {
      /* sessionStorage unavailable — proceed anyway */
    }
    navigate('/checkout')
  }

  return (
    <main className="bg-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500 lg:mb-8" aria-label="Breadcrumb">
          <Link to="/" className="transition-colors hover:text-accent-600">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/products" className="transition-colors hover:text-accent-600">Products</Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/products?category=${product.category}`}
            className="transition-colors hover:text-accent-600"
          >
            {categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="max-w-[200px] truncate text-navy-950">{product.name}</span>
        </nav>

        {/* Top: Gallery + Info */}
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:w-1/2 lg:flex-shrink-0"
          >
            <ProductGallery
              images={enriched.galleryImages}
              selectedIndex={galleryIndex}
              onSelect={setGalleryIndex}
            />
          </motion.div>

          <div className="lg:w-1/2">
            <ProductInfo
              product={product}
              enriched={enriched}
              selectedColor={selectedColor}
              onColorChange={setSelectedColor}
              selectedStorage={selectedStorage}
              onStorageChange={setSelectedStorage}
              quantity={quantity}
              onQuantityChange={setQuantity}
              wishlisted={wishlisted}
              onWishlistToggle={() => toggleWishlist(product)}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
            />
          </div>
        </div>

        {/* Tabs */}
        <section className="mt-12 lg:mt-16">
          <div className="flex flex-wrap gap-6 border-b border-slate-100" role="tablist" aria-label="Product details">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative -mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'border-accent-600 text-accent-600'
                    : 'border-transparent text-slate-500 hover:text-navy-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="pt-6">
            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProductDescription paragraphs={enriched.description} />
                </motion.div>
              )}
              {activeTab === 'specs' && (
                <motion.div
                  key="specs"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProductSpecifications specs={enriched.specs} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Related */}
        <RelatedProducts products={products} excludeId={product.id} category={product.category} />
      </div>
    </main>
  )
}

export default ProductDetails
