import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, SearchX } from 'lucide-react'
import ProductForm from '../../../components/admin/ProductForm'
import useAdminProductStore from '../../../store/adminProductStore'
import { toast } from '../../../components/ui/Toast'
import Button from '../../../components/ui/Button'

function EditProduct() {
  const { id } = useParams()
  const navigate = useNavigate()
  const productId = Number(id)
  const product = useAdminProductStore((state) => state.products.find((item) => item.id === productId))
  const updateProduct = useAdminProductStore((state) => state.updateProduct)

  if (!product) {
    return (
      <section className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <SearchX className="size-8" aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-navy-950">Product not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          We could not find the product with ID {id}.
        </p>
        <Button to="/admin/products" className="mt-6">
          Back to Products
        </Button>
      </section>
    )
  }

  const initialValues = {
    name: product.name,
    brand: product.brand,
    category: product.category,
    price: product.price,
    discount: product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : '',
    stock: product.stock,
    description: `The ${product.name} by ${product.brand} offers premium quality and performance.`,
    specifications: '',
    featured: false,
  }

  const handleSuccess = (data) => {
    updateProduct(productId, data)
    toast.success('Product updated successfully.')
    navigate('/admin/products')
  }

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          to="/admin/products"
          className="flex size-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-navy-950 transition-colors"
          aria-label="Back to products"
        >
          <ArrowLeft className="size-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-navy-950">Edit Product</h1>
          <p className="mt-1 text-sm text-slate-500">Update the details for {product.name}</p>
        </div>
      </div>

      {/* Form */}
      <ProductForm initialValues={initialValues} submitLabel="Update Product" onSuccess={handleSuccess} />

      {/* Back button */}
      <div className="flex justify-start">
        <Button to="/admin/products" variant="outline">
          <ArrowLeft className="size-4" />
          Back to Products
        </Button>
      </div>
    </section>
  )
}

export default EditProduct
