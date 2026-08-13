import { z } from 'zod'

export const CATEGORIES = [
  { value: 'smartphones', label: 'Smartphones' },
  { value: 'earphones', label: 'Earphones' },
  { value: 'airpods', label: 'AirPods' },
  { value: 'tablets', label: 'Tablets' },
  { value: 'headphones', label: 'Headphones' },
  { value: 'chargers', label: 'Chargers' },
]

export const productSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  brand: z.string().trim().min(1, 'Brand is required'),
  category: z.enum(['smartphones', 'earphones', 'airpods', 'tablets', 'headphones', 'chargers']),
  price: z.coerce.number().min(0.01, 'Price must be greater than 0'),
  discount: z.coerce
    .number()
    .min(0, 'Discount cannot be negative')
    .max(100, 'Discount cannot exceed 100%')
    .optional(),
  stock: z.coerce.number().int('Stock must be a whole number').min(0, 'Stock cannot be negative'),
  description: z.string().trim().min(10, 'Description must be at least 10 characters'),
  specifications: z.string().optional(),
  featured: z.boolean(),
})