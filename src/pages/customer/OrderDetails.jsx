import { useParams, Link } from 'react-router-dom'
import { FileQuestion } from 'lucide-react'
import AccountSidebar from '../../components/account/AccountSidebar'
import OrderDetailsPanel from '../../components/account/OrderDetails'
import mockOrders from '../../data/mockOrders'

function OrderDetailsPage() {
  const { id } = useParams()
  const order = mockOrders.find((o) => o.id === id)

  return (
    <section className="bg-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">Order Details</h1>
          <p className="mt-1 text-sm text-slate-500">Review your order status and items.</p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <AccountSidebar />
          <div className="min-w-0 flex-1">
            {order ? (
              <OrderDetailsPanel order={order} />
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100">
                  <FileQuestion className="size-6 text-slate-400" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-navy-950">Order not found</h2>
                <p className="mt-1 text-sm text-slate-500">
                  We couldn&apos;t find order <span className="font-medium">{id}</span>. It may have been removed.
                </p>
                <Link
                  to="/orders"
                  className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
                >
                  View All Orders
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrderDetailsPage