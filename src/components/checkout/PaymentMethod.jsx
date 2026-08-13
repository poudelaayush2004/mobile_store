import { useState } from 'react'
import { CreditCard, Wallet, Banknote, Smartphone } from 'lucide-react'

const PAYMENT_OPTIONS = [
  {
    id: 'cod',
    title: 'Cash on Delivery',
    description: 'Pay when you receive your order',
    icon: Banknote,
  },
  {
    id: 'esewa',
    title: 'eSewa',
    description: 'Pay via eSewa digital wallet',
    icon: Smartphone,
  },
  {
    id: 'khalti',
    title: 'Khalti',
    description: 'Pay via Khalti digital wallet',
    icon: Wallet,
  },
  {
    id: 'card',
    title: 'Credit / Debit Card',
    description: 'Pay with Visa, Mastercard, or other cards',
    icon: CreditCard,
  },
]

function PaymentMethod({ onNext, onBack }) {
  const [selected, setSelected] = useState('cod')
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
  })
  const [cardErrors, setCardErrors] = useState({})

  const validateCard = () => {
    if (selected !== 'card') return true
    const newErrors = {}
    const digits = cardDetails.number.replace(/\s/g, '')
    if (!/^\d{13,19}$/.test(digits)) newErrors.number = 'Enter a valid card number'
    if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) newErrors.expiry = 'MM/YY'
    if (!/^\d{3,4}$/.test(cardDetails.cvv)) newErrors.cvv = 'CVV'
    if (cardDetails.name.trim().length < 2) newErrors.name = 'Name required'
    setCardErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateCard()) {
      onNext(selected)
    }
  }

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`
    return digits
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-navy-950">Payment Method</h2>
        <p className="mt-1 text-sm text-slate-500">Choose how you want to pay. Demo only — no real payment is processed.</p>
      </div>

      <div className="space-y-3">
        {PAYMENT_OPTIONS.map((option) => {
          const Icon = option.icon
          const isSelected = selected === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => { setSelected(option.id); setCardErrors({}) }}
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
                <span className="text-sm font-semibold text-navy-950">{option.title}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{option.description}</span>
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

      {selected === 'card' && (
        <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-950">Card Number</label>
            <input
              type="text"
              placeholder="4242 4242 4242 4242"
              autoComplete="cc-number"
              inputMode="numeric"
              value={cardDetails.number}
              onChange={(e) => setCardDetails({ ...cardDetails, number: formatCardNumber(e.target.value) })}
              className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                cardErrors.number ? 'border-red-400' : 'border-slate-300'
              }`}
            />
            {cardErrors.number && <p className="mt-1 text-xs font-medium text-red-600">{cardErrors.number}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-navy-950">Expiry</label>
              <input
                type="text"
                placeholder="MM/YY"
                autoComplete="cc-exp"
                inputMode="numeric"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({ ...cardDetails, expiry: formatExpiry(e.target.value) })}
                className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                  cardErrors.expiry ? 'border-red-400' : 'border-slate-300'
                }`}
              />
              {cardErrors.expiry && <p className="mt-1 text-xs font-medium text-red-600">{cardErrors.expiry}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-navy-950">CVV</label>
              <input
                type="text"
                placeholder="123"
                autoComplete="cc-csc"
                inputMode="numeric"
                maxLength={4}
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '') })}
                className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                  cardErrors.cvv ? 'border-red-400' : 'border-slate-300'
                }`}
              />
              {cardErrors.cvv && <p className="mt-1 text-xs font-medium text-red-600">{cardErrors.cvv}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-950">Name on Card</label>
            <input
              type="text"
              placeholder="Sita Karki"
              autoComplete="cc-name"
              value={cardDetails.name}
              onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
              className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 ${
                cardErrors.name ? 'border-red-400' : 'border-slate-300'
              }`}
            />
            {cardErrors.name && <p className="mt-1 text-xs font-medium text-red-600">{cardErrors.name}</p>}
          </div>
        </div>
      )}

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
          onClick={handleNext}
          className="h-11 rounded-xl bg-navy-950 px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        >
          Review Order
        </button>
      </div>
    </div>
  )
}

export default PaymentMethod
