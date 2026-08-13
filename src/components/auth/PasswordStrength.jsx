const levels = [
  { label: 'Very weak', minScore: 0, color: 'bg-red-500', width: 'w-1/5' },
  { label: 'Weak', minScore: 1, color: 'bg-orange-500', width: 'w-2/5' },
  { label: 'Fair', minScore: 2, color: 'bg-yellow-500', width: 'w-3/5' },
  { label: 'Strong', minScore: 3, color: 'bg-green-500', width: 'w-4/5' },
  { label: 'Very strong', minScore: 4, color: 'bg-emerald-600', width: 'w-full' },
]

function computeScore(value = '') {
  let score = 0
  if (value.length >= 8) score++
  if (value.length >= 12) score++
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++
  if (/\d/.test(value)) score++
  if (/[^A-Za-z0-9]/.test(value)) score++
  return Math.min(score, 5)
}

function PasswordStrength({ password, className = '' }) {
  if (!password) return null

  const score = computeScore(password)
  const level = levels[Math.min(score, levels.length - 1)]

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">Password strength</span>
        <span className="text-xs font-medium text-slate-700">{level.label}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-200" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={5} aria-label="Password strength">
        <div className={`h-full rounded-full transition-all duration-300 ${level.color} ${level.width}`} />
      </div>
    </div>
  )
}

export default PasswordStrength
