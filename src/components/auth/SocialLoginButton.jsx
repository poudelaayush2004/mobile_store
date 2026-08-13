function SocialLoginButton({ provider = 'Google', onClick, className = '', children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 transition-colors hover:border-navy-950 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${className}`}
    >
      <span className="shrink-0">{children}</span>
      <span className="font-semibold">{provider}</span>
    </button>
  )
}

export default SocialLoginButton