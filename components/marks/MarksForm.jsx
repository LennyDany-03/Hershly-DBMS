'use client'
// components/marks/MarksForm.jsx
// Form to enter a student's mark for a given subject.

import { useState, useEffect } from 'react'

/**
 * @param {{
 *   onSubmit: (data: object) => void,
 *   loading?: boolean
 * }} props
 */
export default function MarksForm({ onSubmit, loading = false }) {
  const [students, setStudents]   = useState([])
  const [studentId, setStudentId] = useState('')
  const [subject, setSubject]     = useState('')
  const [marks, setMarks]         = useState('')
  const [error, setError]         = useState('')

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

    if (!studentId)    return setError('Please select a student.')
    if (!subject.trim()) return setError('Subject is required.')

    const numericMarks = parseInt(marks)
    if (isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      return setError('Marks must be a number between 0 and 100.')
    }

    onSubmit({ student_id: parseInt(studentId), subject: subject.trim(), marks: numericMarks })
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

      {/* Subject */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Subject
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Mathematics"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Marks */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Marks <span className="text-gray-400 font-normal">(0 – 100)</span>
        </label>
        <input
          type="number"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          placeholder="e.g. 78"
          min="0"
          max="100"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {loading ? 'Saving…' : 'Add Marks'}
      </button>
    </form>
  )
}
