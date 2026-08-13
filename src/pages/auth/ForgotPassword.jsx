import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, AlertCircle, KeyRound, CheckCircle, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

import { forgotPasswordSchema, forgotPasswordDefaultValues } from '../../utils/authSchemas'
import useAuthStore from '../../store/authStore'

import InputField from '../../components/auth/InputField'
import FormButton from '../../components/auth/FormButton'
import AuthCard from '../../components/auth/AuthCard'

function ForgotPassword() {
  const { forgotPassword, isLoading: storeLoading, error: storeError } = useAuthStore()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: forgotPasswordDefaultValues,
    mode: 'onBlur',
  })

  const isLoading = isSubmitting || storeLoading

  const [submittedEmail, setSubmittedEmail] = useState(null)

  const onSubmit = async (data) => {
    const result = await forgotPassword(data.email)
    if (result.success) {
      setSubmittedEmail(data.email)
      reset(forgotPasswordDefaultValues)
    }
  }

  if (submittedEmail) {
    return (
      <AuthCard>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="text-center"
        >
          <span className="mx-auto mb-5 inline-flex size-14 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle className="size-7 text-emerald-500" aria-hidden="true" />
          </span>
          <h1 className="text-2xl font-bold text-navy-950">Check your inbox</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
            We sent a password reset link to{' '}
            <span className="font-medium text-navy-950">{submittedEmail}</span>. The link expires
            in 30 minutes. If you don't see it, check your spam folder.
          </p>
          <div className="mt-8">
            <Link
              to="/login"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
            >
              Back to sign in
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Didn't get the email?{' '}
            <button
              type="button"
              onClick={() => setSubmittedEmail(null)}
              className="rounded font-medium text-accent-600 hover:text-accent-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              Try again
            </button>
          </p>
        </motion.div>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      icon={KeyRound}
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link"
    >
      {storeError && (
        <div className="mb-6 flex items-start gap-2.5 rounded-lg bg-red-50 p-3 text-sm" role="alert">
          <AlertCircle className="size-4.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
          <div className="flex-1">
            <p className="font-medium text-red-800">Reset failed</p>
            <p className="mt-0.5 text-red-600">{storeError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <InputField
          label="Email address"
          placeholder="you@example.com"
          type="email"
          autoComplete="email"
          hint="We'll send a reset link to this address."
          error={errors.email?.message}
          required
          {...register('email')}
        />

        <FormButton loading={isLoading} loadingText="Sending reset link…">
          <span className="flex items-center gap-2">
            <Mail className="size-4" aria-hidden="true" />
            Send reset link
          </span>
        </FormButton>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Remembered it?{' '}
        <Link to="/login" className="font-medium text-accent-600 hover:text-accent-500">
          Back to sign in
        </Link>
      </p>
    </AuthCard>
  )
}

export default ForgotPassword