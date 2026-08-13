import { z } from 'zod'

export const employeeSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  role: z.enum(['Administrator', 'Store Manager', 'Sales Staff', 'Inventory Staff', 'Delivery Staff']),
  department: z.enum(['Management', 'Operations', 'Sales', 'Inventory', 'Logistics']),
  joiningDate: z.string().min(1, 'Joining date is required'),
  status: z.enum(['active', 'inactive']),
})
