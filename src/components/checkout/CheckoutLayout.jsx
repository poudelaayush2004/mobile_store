import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, ShieldCheck } from 'lucide-react'
import useCartStore from '../../store/cartStore'
import useCheckoutStore from '../../store/checkoutStore'
import CheckoutSteps from './CheckoutSteps'
import ShippingForm from './ShippingForm'
import AddressForm from './AddressForm'
import DeliveryMethod from './DeliveryMethod'
import PaymentMethod from './PaymentMethod'
import OrderSummary from './OrderSummary'
import CheckoutReview from './CheckoutReview'

function CheckoutLayout() {
  const navigate = useNavigate()

  const items = useCartStore((state) => state.items)
  const subtotal = useCartStore((state) => state.getSubtotal())
  const discount = useCartStore((state) => state.getDiscount())
  const clearCart = useCartStore((state) => state.clearCart)

  const step = useCheckoutStore((state) => state.step)
  const nextStep = useCheckoutStore((state) => state.nextStep)
  const prevStep = useCheckoutStore((state) => state.prevStep)
  const setDeliveryMethod = useCheckoutStore((state) => state.setDeliveryMethod)
  const setPaymentMethod = useCheckoutStore((state) => state.setPaymentMethod)
  const customerInfo = useCheckoutStore((state) => state.customerInfo)
  const shippingAddress = useCheckoutStore((state) => state.shippingAddress)
  const deliveryMethod = useCheckoutStore((state) => state.deliveryMethod)
  const paymentMethod = useCheckoutStore((state) => state.paymentMethod)
  const setOrder = useCheckoutStore((state) => state.setOrder)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const orderPlaced = useRef(false)

  useEffect(() => {
    if (items.length === 0 && !orderPlaced.current) {
      navigate('/cart', { replace: true })
    }
  }, [items.length, navigate])

  const shippingPrice = deliveryMethod === 'express' ? 4.99 : 0
  const total = subtotal + shippingPrice

  const handlePlaceOrder = () => {
    setIsSubmitting(true)
    setTimeout(() => {
      const orderNumber = `AP-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`
      const estimatedDelivery = new Date(Date.now() + (deliveryMethod === 'express' ? 2 : deliveryMethod === 'pickup' ? 0 : 5) * 24 * 60 * 60 * 1000)

      setOrder({
        orderNumber,
        placedAt: new Date().toISOString(),
        estimatedDelivery: estimatedDelivery.toISOString(),
        customerInfo,
        shippingAddress,
        deliveryMethod,
        paymentMethod,
        items: [...items],
        subtotal,
        discount,
        shipping: shippingPrice,
        total,
      })
      orderPlaced.current = true
      navigate('/order-confirmation')
      clearCart()
    }, 1200)
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return <ShippingForm onNext={nextStep} />
      case 2:
        return <AddressForm onNext={nextStep} onBack={prevStep} />
      case 3:
        return (
          <DeliveryMethod
            onNext={(method) => {
              setDeliveryMethod(method)
              nextStep()
            }}
            onBack={prevStep}
          />
        )
      case 4:
        return (
          <PaymentMethod
            onNext={(method) => {
              setPaymentMethod(method)
              nextStep()
            }}
            onBack={prevStep}
          />
        )
      case 5:
        return (
          <CheckoutReview
            customer={customerInfo}
            address={shippingAddress}
            deliveryMethod={deliveryMethod}
            paymentMethod={paymentMethod}
            items={items}
            subtotal={subtotal}
            discount={discount}
            shipping={shippingPrice}
            total={total}
            isSubmitting={isSubmitting}
            onBack={prevStep}
            onPlaceOrder={handlePlaceOrder}
          />
        )
      default:
        return null
    }
  }

  return (
    <section className="bg-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">Checkout</h1>
            <p className="mt-1 text-sm text-slate-500">Complete your purchase in 5 easy steps</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-slate-600 shadow-sm sm:flex">
            <Lock className="size-3.5 text-emerald-600" aria-hidden="true" />
            Secure Checkout
          </div>
        </div>

        {/* Steps */}
        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <CheckoutSteps currentStep={step} />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="min-w-0 flex-1">{renderStep()}</div>

          <div className="w-full shrink-0 lg:w-96">
            <OrderSummary items={items} subtotal={subtotal} discount={discount} deliveryMethod={deliveryMethod} />
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="size-4 text-emerald-600" aria-hidden="true" />
              Your information is encrypted and secure. Demo checkout — no real payment is processed.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CheckoutLayout