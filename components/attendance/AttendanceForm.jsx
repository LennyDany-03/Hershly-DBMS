'use client'
// components/attendance/AttendanceForm.jsx
// Form to mark a student's attendance for a given date.

import { useState, useEffect } from 'react'

/**
 * @param {{
 *   onSubmit: (data: object) => void,
 *   loading?: boolean
 * }} props
 */
export default function AttendanceForm({ onSubmit, loading = false }) {
  const [students, setStudents]     = useState([])
  const [studentId, setStudentId]   = useState('')
  const [date, setDate]             = useState(new Date().toISOString().split('T')[0])
  const [status, setStatus]         = useState('Present')
  const [error, setError]           = useState('')

  // Fetch student list for the dropdown
  useEffect(() => {
    fetch('/api/students')
      .then((r) => r.json())
      .then(({ data }) => setStudents(data ?? []))
      .catch(() => {})
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!studentId) return setError('Please select a student.')
    if (!date)      return setError('Please select a date.')

    onSubmit({ student_id: parseInt(studentId), date, status })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
          {error}
        </p>
      )}

      {/* Student */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Student
        </label>
        <select
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">— Select a student —</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Status toggle */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status
        </label>
        <div className="flex gap-3">
          {['Present', 'Absent'].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setStatus(opt)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                status === opt
                  ? opt === 'Present'
                    ? 'bg-green-600 text-white border-green-600'
                    : 'bg-red-600 text-white border-red-600'
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {loading ? 'Saving…' : 'Mark Attendance'}
      </button>
    </form>
  )
}
