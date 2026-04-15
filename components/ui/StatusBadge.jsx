// components/ui/StatusBadge.jsx
// Renders a color-coded pill badge based on a student's status string.

// Color map: status string → Tailwind background + text classes
const STATUS_STYLES = {
  'Good':            'bg-green-100 text-green-800',
  'At Risk':         'bg-red-100 text-red-800',
  'Low Attendance':  'bg-amber-100 text-amber-800',
}

/**
 * @param {{ status: string }} props
 */
export default function StatusBadge({ status }) {
  const styles = STATUS_STYLES[status] ?? 'bg-gray-100 text-gray-700'

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles}`}
    >
      {status ?? 'Unknown'}
    </span>
  )
}
