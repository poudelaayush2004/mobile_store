import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { shippingAddressSchema, defaultShippingAddressValues } from '../../utils/checkoutSchemas'
import useCheckoutStore from '../../store/checkoutStore'
import AddressFields from '../shared/AddressFields'

function AddressForm({ onNext, onBack }) {
  const shippingAddress = useCheckoutStore((state) => state.shippingAddress)
  const setShippingAddress = useCheckoutStore((state) => state.setShippingAddress)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: { ...defaultShippingAddressValues, ...shippingAddress },
  })

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [])

  const onSubmit = (data) => {
    setShippingAddress(data)
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-navy-950">Shipping Address</h2>
        <p className="mt-1 text-sm text-slate-500">Where should we deliver your order?</p>
      </div>

      <div className="space-y-5">
        <AddressFields register={register} errors={errors} />
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="h-11 rounded-xl border border-slate-300 bg-white px-8 text-sm font-semibold text-slate-700 transition-colors hover:border-navy-950 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
        >
          Back
        </button>
        <button
          type="submit"
          className="h-11 rounded-xl bg-navy-950 px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
        >
          Continue to Delivery
        </button>
      </div>
    </form>
  )
}

export default AddressForm
