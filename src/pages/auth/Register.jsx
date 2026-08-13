import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, UserPlus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { registerSchema, registerDefaultValues } from '../../utils/authSchemas'
import useAuthStore from '../../store/authStore'

import InputField from '../../components/auth/InputField'
import PasswordField from '../../components/auth/PasswordField'
import FormButton from '../../components/auth/FormButton'
import AuthCard from '../../components/auth/AuthCard'
import SocialLoginButton from '../../components/auth/SocialLoginButton'
import PasswordStrength from '../../components/auth/PasswordStrength'

function Register() {
  const navigate = useNavigate()
  const { register: registerUser, isLoading: storeLoading, error: storeError } = useAuthStore()

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: registerDefaultValues,
    mode: 'onBlur',
  })

  const password = watch('password', '')
  const isLoading = isSubmitting || storeLoading

  const onSubmit = async (data) => {
    const result = await registerUser(data)
    if (result.success) {
      navigate('/')
    }
  }

  const socialLogin = async (provider) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const mockUser = {
      id: Date.now().toString(),
      name: `Social User (${provider})`,
      email: `social.${provider.toLowerCase()}@example.com`,
      avatar: null,
      createdAt: new Date().toISOString(),
    }
    useAuthStore.getState().set({ user: mockUser, isAuthenticated: true })
    navigate('/')
  }

  return (
    <AuthCard
      icon={UserPlus}
      title="Create account"
      subtitle="Join AP Store to start shopping"
    >
      <AnimatePresence mode="wait">
        {storeError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mb-6 flex items-start gap-2.5 rounded-lg bg-red-50 p-3 text-sm"
            role="alert"
          >
            <AlertCircle className="size-4.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
            <div className="flex-1">
              <p className="font-medium text-red-800">Registration failed</p>
              <p className="mt-0.5 text-red-600">{storeError}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid sm:grid-cols-2 gap-4">
          <InputField
            label="First name"
            placeholder="Ramesh"
            autoComplete="given-name"
            error={errors.firstName?.message}
            required
            {...register('firstName')}
          />
          <InputField
            label="Last name"
            placeholder="Karki"
            autoComplete="family-name"
            error={errors.lastName?.message}
            required
            {...register('lastName')}
          />
        </div>

        <InputField
          label="Email address"
          placeholder="you@example.com"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          required
          {...register('email')}
        />

        <InputField
          label="Phone number"
          placeholder="+1 (555) 000-0000"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />

        <PasswordField
          label="Password"
          placeholder="••••••••"
          autoComplete="new-password"
          error={errors.password?.message}
          required
          {...register('password')}
        />
        <PasswordStrength password={password} />

        <PasswordField
          label="Confirm password"
          placeholder="••••••••"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          required
          {...register('confirmPassword')}
        />

        <div className="flex items-start gap-2.5">
          <input
            type="checkbox"
            id="terms"
            className="mt-1 h-4 w-4 rounded border-slate-300 text-accent-600 focus:ring-accent-500"
            {...register('terms')}
          />
          <label htmlFor="terms" className="text-sm text-slate-600">
            I agree to the{' '}
            <Link to="/terms" className="font-medium text-accent-600 hover:text-accent-500 underline underline-offset-2">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="font-medium text-accent-600 hover:text-accent-500 underline underline-offset-2">
              Privacy Policy
            </Link>
            {errors.terms && (
              <p className="mt-1.5 text-xs font-medium text-red-600">{errors.terms.message}</p>
            )}
          </label>
        </div>

        <FormButton loading={isLoading} loadingText="Creating account…">
          <span className="flex items-center gap-2">
            <UserPlus className="size-4" aria-hidden="true" />
            Create account
          </span>
        </FormButton>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-slate-400">Or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <SocialLoginButton
          provider="Google"
          onClick={() => socialLogin('Google')}
          disabled={isLoading}
        >
          <svg className="size-4.5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
        </SocialLoginButton>
        <SocialLoginButton
          provider="Apple"
          onClick={() => socialLogin('Apple')}
          disabled={isLoading}
        >
          <svg className="size-4.5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M17.05 20.69c.67-.67 1.73-1.63 2.55-2.83.75-1.09 1.22-2.47 1.22-3.93 0-2.66-2.09-4.84-4.74-4.84H13.2v-2.24c0-1.55 1.26-2.81 2.81-2.81 1.55 0 2.81 1.26 2.81 2.81v2.24h2.84c-.27-2.98-2.73-5.44-5.7-5.44-2.95 0-5.41 2.46-5.41 5.49 0 2.98 2.42 5.42 5.38 5.42 1.52 0 2.85-.63 3.79-1.61l-1.9-1.73c-.82.82-1.93 1.34-3.25 1.34-2.2 0-3.98-1.87-3.98-4.18 0-2.3 1.78-4.17 3.98-4.17 1.31 0 2.4.5 3.2 1.31l1.96-1.79c-.87-1.07-2.19-1.73-3.79-1.73-4.09 0-7.41 3.32-7.41 7.41s3.32 7.41 7.41 7.41c5.17 0 6.79-3.83 6.94-4.03z"
            />
          </svg>
        </SocialLoginButton>
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-accent-600 hover:text-accent-500">
          Sign in
        </Link>
      </p>
    </AuthCard>
  )
}

export default Register
