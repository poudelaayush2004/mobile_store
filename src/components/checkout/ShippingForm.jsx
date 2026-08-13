import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, Phone, User } from 'lucide-react'
import { customerInfoSchema, defaultCustomerInfoValues } from '../../utils/checkoutSchemas'
import useCheckoutStore from '../../store/checkoutStore'
import FormField from './FormField'

function ShippingForm({ onNext }) {
  const customerInfo = useCheckoutStore((state) => state.customerInfo)
  const setCustomerInfo = useCheckoutStore((state) => state.setCustomerInfo)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(customerInfoSchema),
    defaultValues: {
      ...defaultCustomerInfoValues,
      ...customerInfo,
    },
  })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const onSubmit = (data) => {
    setCustomerInfo(data)
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-navy-950">Customer Information</h2>
        <p className="mt-1 text-sm text-slate-500">Tell us who is placing this order.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="First Name" error={errors.firstName?.message}>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              autoComplete="given-name"
              placeholder="Jane"
              {...register('firstName')}
              className={`h-11 w-full rounded-xl border bg-white pl-9 pr-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                errors.firstName ? 'border-red-400' : 'border-slate-300'
              }`}
            />
          </div>
        </FormField>

        <FormField label="Last Name" error={errors.lastName?.message}>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              autoComplete="family-name"
              placeholder="Karki"
              {...register('lastName')}
              className={`h-11 w-full rounded-xl border bg-white pl-9 pr-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                errors.lastName ? 'border-red-400' : 'border-slate-300'
              }`}
            />
          </div>
        </FormField>

        <FormField label="Email" error={errors.email?.message} className="sm:col-span-2">
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              {...register('email')}
              className={`h-11 w-full rounded-xl border bg-white pl-9 pr-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                errors.email ? 'border-red-400' : 'border-slate-300'
              }`}
            />
          </div>
        </FormField>

        <FormField label="Phone" error={errors.phone?.message} className="sm:col-span-2">
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="tel"
              autoComplete="tel"
              placeholder="+977 98XXXXXXXX"
              {...register('phone')}
              className={`h-11 w-full rounded-xl border bg-white pl-9 pr-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                errors.phone ? 'border-red-400' : 'border-slate-300'
              }`}
            />
          </div>
        </FormField>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          className="h-11 rounded-xl bg-navy-950 px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
        >
          Continue to Shipping
        </button>
      </div>
    </form>
  )
}

export default ShippingForm
