import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const colorMap = {
  accent:  { bg: '#EDF3FC', text: '#064BD4' },
  blue:    { bg: '#E8F1FF', text: '#0864E5' },
  amber:   { bg: '#FFF7DD', text: '#FBB91E' },
  emerald: { bg: '#E7F7EF', text: '#068C53' },
  red:     { bg: '#FDECEC', text: '#EF4444' },
  orange:  { bg: '#FFF3EE', text: '#FA6325' },
}

const trendColors = {
  up:      '#068C53',
  down:    '#EF4444',
  neutral: '#9FAEC1',
}

const TrendIcons = { up: TrendingUp, down: TrendingDown, neutral: Minus }

function StatCard({ title, value, change, icon, trend = 'neutral', color = 'accent' }) {
  const TrendIcon = TrendIcons[trend]
  const { bg, text } = colorMap[color] ?? colorMap.accent

  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-sm text-neutral-500">{title}</p>
          <p className="mt-1 text-2xl font-bold text-neutral-900">{value}</p>
          {change && (
            <div className="mt-1 flex items-center gap-1 text-xs font-medium" style={{ color: trendColors[trend] }}>
              <TrendIcon className="size-3" aria-hidden="true" />
              <span>{change}</span>
              <span className="font-normal text-neutral-400">vs last month</span>
            </div>
          )}
        </div>
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl" style={{ background: bg, color: text }}>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default StatCard
