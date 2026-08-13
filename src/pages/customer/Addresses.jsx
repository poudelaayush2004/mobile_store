import { useState } from 'react'
import { Plus, MapPin } from 'lucide-react'
import AccountSidebar from '../../components/account/AccountSidebar'
import AddressCard from '../../components/account/AddressCard'
import AddressForm from '../../components/account/AddressForm'
import useAccountStore from '../../store/accountStore'

function Addresses() {
  const addresses = useAccountStore((state) => state.addresses)
  const [editingId, setEditingId] = useState(null)
  const [isAdding, setIsAdding] = useState(false)

  const handleEdit = (id) => {
    setEditingId(id)
    setIsAdding(false)
  }

  const handleAdd = () => {
    setEditingId(null)
    setIsAdding(true)
  }

  const handleSuccess = () => {
    setEditingId(null)
    setIsAdding(false)
  }

  const showForm = isAdding || editingId !== null

  return (
    <section className="bg-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">My Addresses</h1>
          <p className="mt-1 text-sm text-slate-500">Manage your saved delivery addresses.</p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <AccountSidebar />
          <div className="min-w-0 flex-1">
            {showForm ? (
              <AddressForm
                addressId={editingId}
                onSuccess={handleSuccess}
                onCancel={() => {
                  setEditingId(null)
                  setIsAdding(false)
                }}
              />
            ) : (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-navy-950">
                    Saved Addresses ({addresses.length})
                  </h2>
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    Add Address
                  </button>
                </div>

                {addresses.length === 0 ? (
                  <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100">
                      <MapPin className="size-6 text-slate-400" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-navy-950">No saved addresses</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Save addresses to speed up your checkout process.
                    </p>
                    <button
                      type="button"
                      onClick={handleAdd}
                      className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
                    >
                      Add Your First Address
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {addresses.map((address) => (
                      <AddressCard key={address.id} address={address} onEdit={handleEdit} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Addresses