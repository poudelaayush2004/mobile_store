import { MapPin, Edit, Trash2, Check } from 'lucide-react'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useAccountStore from '../../store/accountStore'

function AddressCard({ address, onEdit }) {
  const removeAddress = useAccountStore((state) => state.removeAddress)
  const setDefaultAddress = useAccountStore((state) => state.setDefaultAddress)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const handleDelete = () => {
    removeAddress(address.id)
    setConfirmDelete(false)
  }

  return (
    <div className="relative rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:border-accent-200 hover:shadow-card">
      {address.isDefault && (
        <span className="absolute -top-2 -right-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
          <Check className="size-3" aria-hidden="true" />
          Default
        </span>
      )}

      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0 flex-1 basis-40">
          <div className="flex items-center gap-2">
            <MapPin className="size-5 shrink-0 text-accent-500" aria-hidden="true" />
            <span className="text-sm font-semibold text-navy-950">{address.label}</span>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            {address.firstName} {address.lastName}
          </p>
          <p className="text-sm text-slate-600">{address.addressLine1}</p>
          {address.addressLine2 && <p className="text-sm text-slate-600">{address.addressLine2}</p>}
          <p className="text-sm text-slate-600">
            {address.city}, {address.state} {address.zipCode}
          </p>
          <p className="text-sm text-slate-600">{address.country}</p>
          <p className="mt-1 text-sm text-slate-600">{address.phone}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!address.isDefault && (
            <button
              type="button"
              onClick={() => setDefaultAddress(address.id)}
              className="flex h-9 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-medium text-slate-600 ring-1 ring-slate-200 transition-colors hover:text-navy-950 hover:ring-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              <Check className="size-4" aria-hidden="true" />
              Set default
            </button>
          )}
          <button
            type="button"
            onClick={() => onEdit?.(address.id)}
            className="flex h-9 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-medium text-slate-600 ring-1 ring-slate-200 transition-colors hover:text-navy-950 hover:ring-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          >
            <Edit className="size-4" aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="flex h-9 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-medium text-red-600 ring-1 ring-red-200 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>

      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setConfirmDelete(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 id="delete-title" className="text-base font-bold text-navy-950">
                Delete address?
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                This action cannot be undone. The address will be permanently removed.
              </p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-navy-950 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="h-11 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AddressCard