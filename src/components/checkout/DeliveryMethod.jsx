import { useState } from 'react'
import { Truck, Zap, Store, Package } from 'lucide-react'
import { formatMoney } from '../../utils/orderStatus'

const DELIVERY_OPTIONS = [
  {
    id: 'standard',
    title: 'Standard Delivery',
    eta: '3-5 business days',
    price: 0,
    icon: Truck,
  },
  {
    id: 'express',
    title: 'Express Delivery',
    eta: '1-2 business days',
    price: 665,
    icon: Zap,
  },
  {
    id: 'pickup',
    title: 'Store Pickup',
    eta: 'Ready in 2 hours',
    price: 0,
    icon: Store,
  },
]

function DeliveryMethod({ onNext, onBack }) {
  const [selected, setSelected] = useState('standard')

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-navy-950">Delivery Method</h2>
        <p className="mt-1 text-sm text-slate-500">Choose how fast you want your order delivered.</p>
      </div>

      <div className="space-y-4">
        {DELIVERY_OPTIONS.map((option) => {
          const Icon = option.icon
          const isSelected = selected === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option.id)}
              className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${
                isSelected
                  ? 'border-accent-500 bg-accent-50 ring-2 ring-accent-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <span
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                  isSelected ? 'bg-accent-500 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>

              <span className="flex-1 min-w-0">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-navy-950">{option.title}</span>
                  {option.id === 'pickup' && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600">
                      Free
                    </span>
                  )}
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                  <Package className="size-3.5" aria-hidden="true" />
                  {option.eta}
                </span>
              </span>

              <span className="text-sm font-bold text-navy-950">
                {option.price === 0 ? 'Free' : formatMoney(option.price)}
              </span>

              <span
                className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  isSelected ? 'border-accent-500' : 'border-slate-300'
                }`}
              >
                {isSelected && <span className="size-2.5 rounded-full bg-accent-500" />}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="h-11 rounded-xl border border-slate-300 bg-white px-8 text-sm font-semibold text-slate-700 transition-colors hover:border-navy-950 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => onNext(selected)}
          className="h-11 rounded-xl bg-navy-950 px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  )
}

export default DeliveryMethod
