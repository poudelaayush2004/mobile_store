import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ProductForm from '../../../components/admin/ProductForm'
import useAdminProductStore from '../../../store/adminProductStore'
import { toast } from '../../../components/ui/Toast'

function AddProduct() {
  const navigate = useNavigate()
  const addProduct = useAdminProductStore((s) => s.addProduct)

  const handleSuccess = (data) => {
    addProduct(data)
    toast.success('Product created successfully.')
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
          <h1 className="text-2xl font-bold text-navy-950">Add Product</h1>
          <p className="mt-1 text-sm text-slate-500">Create a new product for your store</p>
        </div>
      </div>

      {/* Form */}
      <ProductForm submitLabel="Create Product" onSuccess={handleSuccess} />
    </section>
  )
}

export default AddProduct
