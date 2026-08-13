import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-8xl font-bold text-slate-200">404</p>
      <h1 className="text-2xl font-bold text-navy-950">Page not found</h1>
      <p className="text-slate-500">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="mt-2 rounded-xl bg-accent-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
