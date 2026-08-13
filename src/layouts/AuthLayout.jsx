import { Suspense } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Smartphone, ArrowLeft } from 'lucide-react'

function AuthLayout() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-slate-50 px-4 py-10 sm:py-14">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 size-80 rounded-full bg-accent-100/60 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 size-96 rounded-full bg-navy-100/60 blur-3xl" />
      </div>

      {/* Brand header */}
      <header className="relative z-10 mb-8 text-center sm:mb-10">
        <Link
          to="/"
          className="inline-flex flex-col items-center gap-3"
          aria-label="AP Store — back to home"
        >
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy-950 shadow-card">
            <Smartphone className="size-6 text-accent-400" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight text-navy-950">AP Store</span>
        </Link>
      </header>

      {/* Form */}
      <main className="relative z-10 mx-auto w-full max-w-md flex-1">
        <Suspense fallback={
          <div className="flex min-h-[40vh] items-center justify-center">
            <div className="size-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-700" />
          </div>
        }>
          <Outlet />
        </Suspense>
      </main>

      <p className="relative z-10 mt-8 text-center text-sm text-slate-500">
        <Link to="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-navy-950">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to store
        </Link>
      </p>
    </div>
  )
}

export default AuthLayout