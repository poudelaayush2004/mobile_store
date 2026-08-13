import { z } from 'zod'

export const profileSchema = z.object({
  firstName: z.string().trim().min(2, 'Must be at least 2 characters').max(50, 'Must be at most 50 characters'),
  lastName: z.string().trim().min(2, 'Must be at least 2 characters').max(50, 'Must be at most 50 characters'),
  email: z.email('Enter a valid email address'),
  phone: z.string().trim().regex(/^[+]?[0-9][0-9\s\-()]{6,16}$/, 'Enter a valid phone number'),
  gender: z.enum(['male', 'female', 'other', 'prefer-not-to-say'], {
    errorMap: () => ({ message: 'Select a gender' }),
  }),
})

export const addressSchema = z.object({
  label: z.string().trim().min(1, 'Required').max(20, 'Must be at most 20 characters'),
  firstName: z.string().trim().min(2, 'Must be at least 2 characters').max(50, 'Must be at most 50 characters'),
  lastName: z.string().trim().min(2, 'Must be at least 2 characters').max(50, 'Must be at most 50 characters'),
  addressLine1: z.string().trim().min(1, 'Required').max(100, 'Must be at most 100 characters'),
  addressLine2: z.string().trim().max(100, 'Must be at most 100 characters').optional().or(z.literal('')),
  city: z.string().trim().min(1, 'Required').max(50, 'Must be at most 50 characters'),
  state: z.string().trim().min(1, 'Required').max(50, 'Must be at most 50 characters'),
  zipCode: z.string().trim().min(1, 'Required').regex(/^[0-9]{5,10}$/, 'Enter a valid ZIP/postal code'),
  country: z.string().min(1, 'Select a country'),
  phone: z.string().trim().regex(/^[+]?[0-9][0-9\s\-()]{6,16}$/, 'Enter a valid phone number'),
})

export const defaultAddressValues = {
  label: 'Home',
  firstName: '',
  lastName: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: 'Bagmati',
  zipCode: '',
  country: 'Nepal',
  phone: '',
}
