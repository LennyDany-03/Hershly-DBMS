'use client'
// app/report/page.jsx
// Full performance report — shows all students with color-coded status badges.

import { useState, useEffect } from 'react'
import StatusBadge from '@/components/ui/StatusBadge'
import { formatPercentage } from '@/lib/helpers'

export default function ReportPage() {
  const [report, setReport]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/report')
        const { data, error: apiError } = await res.json()
        if (apiError) throw new Error(apiError)
        setReport(data ?? [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Summary counts
  const goodCount    = report.filter((r) => r.status === 'Good').length
  const riskCount    = report.filter((r) => r.status === 'At Risk').length
  const lowAttCount  = report.filter((r) => r.status === 'Low Attendance').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Performance Report</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Student-level performance including average marks and attendance
        </p>
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      {/* Summary chips */}
      {!loading && report.length > 0 && (
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
            ✅ Good: {goodCount}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-red-100 text-red-800">
            ⚠️ At Risk: {riskCount}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-amber-100 text-amber-800">
            📋 Low Attendance: {lowAttCount}
          </span>
        </div>
      )}

      {/* Full report table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {loading ? (
          <p className="text-gray-500 text-sm p-6">Loading report…</p>
        ) : report.length === 0 ? (
          <p className="text-gray-500 text-sm p-6 text-center">
            No report data yet. Add marks for students to generate a report.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">#</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Student Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Avg Marks</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Attendance %</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {report.map((row, idx) => (
                  <tr key={row.student_id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-400">{idx + 1}</td>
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
        )}
      </div>
    </div>
  )
}
