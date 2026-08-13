import { Check } from 'lucide-react'

const STEPS = [
  { id: 1, label: 'Customer Info' },
  { id: 2, label: 'Shipping Address' },
  { id: 3, label: 'Delivery' },
  { id: 4, label: 'Payment' },
  { id: 5, label: 'Review' },
]

function CheckoutSteps({ currentStep }) {
  return (
    <ol className="flex items-center gap-2 overflow-x-auto py-2 sm:gap-3" aria-label="Checkout progress">
      {STEPS.map((step, index) => {
        const isDone = step.id < currentStep
        const isActive = step.id === currentStep
        return (
          <li key={step.id} className="flex items-center gap-2 sm:gap-3">
            {index > 0 && (
              <div className={`h-px w-6 shrink-0 sm:w-10 ${isDone ? 'bg-accent-500' : 'bg-slate-200'}`} />
            )}
            <div className="flex items-center gap-2">
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                  isDone
                    ? 'bg-accent-500 text-white'
                    : isActive
                      ? 'bg-navy-950 text-white'
                      : 'bg-slate-200 text-slate-500'
                }`}
              >
                {isDone ? <Check className="size-3.5" aria-hidden="true" /> : step.id}
              </span>
              <span
                className={`hidden whitespace-nowrap text-xs font-medium sm:block ${
                  isActive ? 'text-navy-950' : isDone ? 'text-accent-600' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default CheckoutSteps