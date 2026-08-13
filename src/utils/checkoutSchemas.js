import { z } from 'zod'

const nameSchema = z
  .string()
  .trim()
  .min(2, 'Must be at least 2 characters')
  .max(50, 'Must be at most 50 characters')
  .regex(/^[a-zA-Z][a-zA-Z\s'-]*$/, 'Only letters, spaces, hyphens and apostrophes')

const emailSchema = z.email('Enter a valid email address')

const phoneSchema = z
  .string()
  .trim()
  .regex(/^[+]?[0-9][0-9\s\-()]{6,16}$/, 'Enter a valid phone number')

const addressLineSchema = z
  .string()
  .trim()
  .min(1, 'Required')
  .max(100, 'Must be at most 100 characters')

const citySchema = z
  .string()
  .trim()
  .min(1, 'Required')
  .max(50, 'Must be at most 50 characters')

const stateSchema = z
  .string()
  .trim()
  .min(1, 'Required')
  .max(50, 'Must be at most 50 characters')

const zipCodeSchema = z
  .string()
  .trim()
  .min(1, 'Required')
  .regex(/^[0-9]{5,10}$/, 'Enter a valid ZIP/postal code')

const countrySchema = z.string().min(1, 'Select a country')

export const customerInfoSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
})

export const shippingAddressSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  addressLine1: addressLineSchema,
  addressLine2: z.string().trim().max(100, 'Must be at most 100 characters').optional().or(z.literal('')),
  city: citySchema,
  state: stateSchema,
  zipCode: zipCodeSchema,
  country: countrySchema,
  phone: phoneSchema,
})

export const deliveryMethodSchema = z.object({
  methodId: z.enum(['standard', 'express', 'pickup'], {
    errorMap: () => ({ message: 'Select a delivery method' }),
  }),
})

export const paymentMethodSchema = z.object({
  methodId: z.enum(['cod', 'esewa', 'khalti', 'card'], {
    errorMap: () => ({ message: 'Select a payment method' }),
  }),
  // Card-specific fields (only required when methodId === 'card')
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional(),
  cardName: z.string().optional(),
}).refine((data) => {
  if (data.methodId === 'card') {
    return data.cardNumber && data.cardNumber.replace(/\s/g, '').length >= 13
  }
  return true
}, {
  message: 'Enter a valid card number',
  path: ['cardNumber'],
}).refine((data) => {
  if (data.methodId === 'card') {
    return data.cardExpiry && /^\d{2}\/\d{2}$/.test(data.cardExpiry)
  }
  return true
}, {
  message: 'Enter expiry as MM/YY',
  path: ['cardExpiry'],
}).refine((data) => {
  if (data.methodId === 'card') {
    return data.cardCvv && /^\d{3,4}$/.test(data.cardCvv)
  }
  return true
}, {
  message: 'Enter a valid CVV',
  path: ['cardCvv'],
}).refine((data) => {
  if (data.methodId === 'card') {
    return data.cardName && data.cardName.trim().length >= 2
  }
  return true
}, {
  message: 'Enter name on card',
  path: ['cardName'],
})

export const checkoutStepSchema = z.discriminatedUnion('step', [
  z.object({ step: z.literal(1), data: customerInfoSchema }),
  z.object({ step: z.literal(2), data: shippingAddressSchema }),
  z.object({ step: z.literal(3), data: deliveryMethodSchema }),
  z.object({ step: z.literal(4), data: paymentMethodSchema }),
])

export const defaultCustomerInfoValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
}

export const defaultShippingAddressValues = {
  firstName: '',
  lastName: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'Nepal',
  phone: '',
}

export const defaultDeliveryMethodValues = {
  methodId: 'standard',
}

export const defaultPaymentMethodValues = {
  methodId: 'cod',
  cardNumber: '',
  cardExpiry: '',
  cardCvv: '',
  cardName: '',
}

export const COUNTRIES = [
  'Nepal',
  'India',
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'Germany',
  'France',
  'Japan',
]