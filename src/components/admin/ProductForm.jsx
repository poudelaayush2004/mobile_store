import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Save, CheckCircle2, Image as ImageIcon, X } from 'lucide-react'
import { productSchema, CATEGORIES } from '../../utils/adminProductSchema'

const DEFAULT_VALUES = {
  name: '',
  brand: '',
  category: 'smartphones',
  price: '',
  discount: '',
  stock: '',
  description: '',
  specifications: '',
  featured: false,
}

function ProductForm({ initialValues, submitLabel = 'Create Product', onSuccess }) {
  const [imagePreview, setImagePreview] = useState(null)
  const [saved, setSaved] = useState(false)
  const fileInputRef = useRef(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: initialValues || DEFAULT_VALUES,
  })

  const onSubmit = (data) => {
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      onSuccess?.(data)
    }, 1500)
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setImagePreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Info */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-navy-950">Basic Information</h3>
        <p className="mt-1 text-sm text-slate-500">Product name, brand, and category details.</p>

        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Product Name" error={errors.name?.message}>
              <input
                type="text"
                placeholder="e.g. iPhone 17 Pro Max"
                className={inputClass(!!errors.name)}
                {...register('name')}
              />
            </Field>
            <Field label="Brand" error={errors.brand?.message}>
              <input
                type="text"
                placeholder="e.g. Apple"
                className={inputClass(!!errors.brand)}
                {...register('brand')}
              />
            </Field>
          </div>

          <Field label="Category" error={errors.category?.message}>
            <select
              className={inputClass(!!errors.category)}
              {...register('category')}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </section>

      {/* Pricing & Inventory */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-navy-950">Pricing & Inventory</h3>
        <p className="mt-1 text-sm text-slate-500">Set product price, discount, and available stock.</p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Field label="Price (Rs.)" error={errors.price?.message}>
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              className={inputClass(!!errors.price)}
              {...register('price')}
            />
          </Field>
          <Field label="Discount (%)" error={errors.discount?.message}>
            <input
              type="number"
              step="1"
              min="0"
              max="100"
              placeholder="0"
              className={inputClass(!!errors.discount)}
              {...register('discount')}
            />
          </Field>
          <Field label="Stock" error={errors.stock?.message}>
            <input
              type="number"
              step="1"
              min="0"
              placeholder="0"
              className={inputClass(!!errors.stock)}
              {...register('stock')}
            />
          </Field>
        </div>
      </section>

      {/* Description & Specs */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-navy-950">Details</h3>
        <p className="mt-1 text-sm text-slate-500">Product description and specifications.</p>

        <div className="mt-5 space-y-4">
          <Field label="Description" error={errors.description?.message}>
            <textarea
              rows={4}
              placeholder="Describe the product features, specifications, and benefits..."
              className={inputClass(!!errors.description)}
              {...register('description')}
            />
          </Field>

          <Field label="Specifications (optional)" error={errors.specifications?.message}>
            <textarea
              rows={3}
              placeholder={'Display: 6.7 inch OLED\nBattery: 4441 mAh\nRAM: 8GB'}
              className={inputClass(!!errors.specifications)}
              {...register('specifications')}
            />
            <p className="mt-1 text-xs text-slate-400">One key:value pair per line</p>
          </Field>
        </div>
      </section>

      {/* Image */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-navy-950">Product Image</h3>
        <p className="mt-1 text-sm text-slate-500">Upload a product image.</p>

        <div className="mt-5">
          {imagePreview ? (
            <div className="relative inline-block">
              <img
                src={imagePreview}
                alt="Product preview"
                className="size-32 rounded-xl object-cover ring-1 ring-slate-200"
              />
              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-red-500 text-white transition-colors hover:bg-red-400"
                aria-label="Remove image"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 p-8 transition-colors hover:border-accent-300 hover:bg-accent-50/30"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <ImageIcon className="size-6" aria-hidden="true" />
              </div>
              <span className="text-sm font-medium text-slate-600">Click to upload image</span>
              <span className="text-xs text-slate-400">PNG, JPG up to 5MB</span>
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            aria-hidden="true"
          />
        </div>
      </section>

      {/* Featured */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-navy-950">Featured Product</h3>
            <p className="mt-0.5 text-sm text-slate-500">Feature this product on the homepage</p>
          </div>
          <label className="relative inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="peer sr-only"
              {...register('featured')}
            />
            <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-accent-600" />
            <span className="absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
          </label>
        </div>
      </section>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        {saved && (
          <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            {submitLabel.includes('Update') ? 'Updated' : 'Created'}
          </span>
        )}
        <button
          type="submit"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
        >
          <Save className="size-4" aria-hidden="true" />
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy-950">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

function inputClass(hasError) {
  return `h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-navy-950 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-300 focus:border-accent-500 focus:ring-accent-100'
  }`
}

export default ProductForm