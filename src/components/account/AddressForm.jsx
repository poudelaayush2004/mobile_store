import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Save, ArrowLeft } from 'lucide-react'
import { addressSchema, defaultAddressValues } from '../../utils/accountSchemas'
import useAccountStore from '../../store/accountStore'
import AddressFields, { Field, inputClass } from '../shared/AddressFields'

function AddressForm({ addressId, onSuccess, onCancel }) {
  const addresses = useAccountStore((state) => state.addresses)
  const addAddress = useAccountStore((state) => state.addAddress)
  const updateAddress = useAccountStore((state) => state.updateAddress)
  const isEditing = !!addressId
  const address = addresses.find((a) => a.id === addressId) || defaultAddressValues

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      label: address.label,
      firstName: address.firstName,
      lastName: address.lastName,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2 || '',
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      country: address.country,
      phone: address.phone,
    },
  })

  const onSubmit = (data) => {
    if (isEditing) updateAddress(addressId, data)
    else addAddress(data)
    onSuccess?.()
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onCancel?.()}
          className="flex h-9 items-center justify-center rounded-xl text-slate-500 hover:text-navy-950 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          aria-label="Back"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-navy-950">
            {isEditing ? 'Edit Address' : 'Add New Address'}
          </h2>
          <p className="text-sm text-slate-500">
            {isEditing ? 'Update your saved address.' : 'Save a new delivery address.'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        <Field label="Label" error={errors.label?.message}>
          <input
            type="text"
            placeholder="Home, Office, etc."
            autoComplete="off"
            className={inputClass(!!errors.label)}
            {...register('label')}
          />
        </Field>

        <AddressFields register={register} errors={errors} />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isDefault"
            className="size-4 rounded border-slate-300 text-accent-600 focus:ring-accent-500"
            {...register('isDefault')}
          />
          <label htmlFor="isDefault" className="text-sm text-slate-600">
            Set as default shipping address
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => onCancel?.()}
            className="h-11 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 transition-colors hover:border-navy-950 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            <Save className="size-4" aria-hidden="true" />
            {isEditing ? 'Update' : 'Save'} Address
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddressForm
