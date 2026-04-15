'use client'
// components/teachers/TeacherForm.jsx
// Add / Edit teacher form.

import { useState } from 'react'

/**
 * @param {{
 *   initialData?: { name: string, subject: string },
 *   onSubmit: (data: object) => void,
 *   onCancel: () => void,
 *   loading?: boolean
 * }} props
 */
export default function TeacherForm({ initialData, onSubmit, onCancel, loading = false }) {
  const [name, setName]       = useState(initialData?.name    ?? '')
  const [subject, setSubject] = useState(initialData?.subject ?? '')
  const [error, setError]     = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!name.trim())    return setError('Name is required.')
    if (!subject.trim()) return setError('Subject is required.')

    onSubmit({ name: name.trim(), subject: subject.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
          {error}
        </p>
      )}

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Mr. James Osei"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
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

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Saving…' : initialData ? 'Update Teacher' : 'Add Teacher'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
