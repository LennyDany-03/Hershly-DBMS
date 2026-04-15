// components/dashboard/StatsCard.jsx
// A single stat widget showing a title, large value, and optional icon.
// Server Component — pure display, no interactivity.

/**
 * @param {{
 *   title: string,
 *   value: string | number,
 *   color: 'blue' | 'green' | 'purple' | 'red',
 *   icon: string
 * }} props
 */
export default function StatsCard({ title, value, color = 'blue', icon }) {
  const colorMap = {
    blue:   'bg-blue-50 border-blue-200 text-blue-700',
    green:  'bg-green-50 border-green-200 text-green-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    red:    'bg-red-50 border-red-200 text-red-700',
  }

  const iconBgMap = {
    blue:   'bg-blue-100',
    green:  'bg-green-100',
    purple: 'bg-purple-100',
    red:    'bg-red-100',
  }

  return (
    <div className={`rounded-xl border p-5 ${colorMap[color] ?? colorMap.blue}`}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium opacity-80">{title}</p>
        {icon && (
          <span className={`text-xl p-2 rounded-lg ${iconBgMap[color] ?? iconBgMap.blue}`}>
            {icon}
          </span>
        )}
      </div>
      <p className="text-4xl font-bold">{value ?? '—'}</p>
    </div>
  )
}
