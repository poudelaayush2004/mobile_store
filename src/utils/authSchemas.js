import { z } from 'zod'

const nameSchema = z
  .string()
  .trim()
  .min(2, 'Must be at least 2 characters')
  .max(50, 'Must be at most 50 characters')
  .regex(/^[a-zA-Z][a-zA-Z\s'-]*$/, 'Only letters, spaces, hyphens and apostrophes')

const emailSchema = z.email('Enter a valid email address')

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(72, 'Password must be at most 72 characters')
  .refine((value) => /[A-Z]/.test(value), {
    message: 'Must include at least one uppercase letter',
  })
  .refine((value) => /[a-z]/.test(value), {
    message: 'Must include at least one lowercase letter',
  })
  .refine((value) => /\d/.test(value), {
    message: 'Must include at least one number',
  })
  .refine((value) => /[^A-Za-z0-9]/.test(value), {
    message: 'Must include at least one special character',
  })

const phoneSchema = z
  .string()
  .trim()
  .regex(/^[+]?[0-9][0-9\s\-()]{6,16}$/, 'Enter a valid phone number')

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
})

export const registerSchema = z
  .object({
    firstName: nameSchema,
    lastName: nameSchema,
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    terms: z.boolean().refine((value) => value === true, {
      message: 'You must accept the Terms of Service',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export const forgotPasswordSchema = z.object({
  email: emailSchema,
})

export const defaultLoginValues = { email: '', password: '', rememberMe: false }

export const defaultRegisterValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

export const defaultForgotPasswordValues = { email: '' }

export const loginDefaultValues = defaultLoginValues
export const registerDefaultValues = defaultRegisterValues
export const forgotPasswordDefaultValues = defaultForgotPasswordValues