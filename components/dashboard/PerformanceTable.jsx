// components/dashboard/PerformanceTable.jsx
// Compact performance table used on the Dashboard.
// Shows top students from the student_report view with a StatusBadge.

import StatusBadge from '@/components/ui/StatusBadge'
import { formatPercentage } from '@/lib/helpers'

/**
 * @param {{
 *   data: Array<{
 *     student_id: number,
 *     name: string,
 *     avg_marks: number,
 *     attendance_percentage: number,
 *     status: string
 *   }>
 * }} props
 */
export default function PerformanceTable({ data }) {
  if (!data || data.length === 0) {
    return (
      <p className="text-gray-500 text-sm py-6 text-center">
        No report data yet. Add marks to see performance.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Name</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Avg Marks</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Attendance</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {data.map((row) => (
            <tr key={row.student_id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-medium text-gray-800">{row.name}</td>
              <td className="px-4 py-3 text-gray-600">{row.avg_marks ?? '—'}</td>
              <td className="px-4 py-3 text-gray-600">
                {formatPercentage(row.attendance_percentage)}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={row.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
