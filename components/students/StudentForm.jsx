'use client'
// components/students/StudentForm.jsx
// Add / Edit student form.
// When initialData is provided the form is pre-filled for editing.

import { useState, useEffect } from 'react'

/**
 * @param {{
 *   initialData?: { name: string, age: number, class_id: number|null },
 *   onSubmit: (data: object) => void,
 *   onCancel: () => void,
 *   loading?: boolean
 * }} props
 */
export default function StudentForm({ initialData, onSubmit, onCancel, loading = false }) {
  const [name, setName]       = useState(initialData?.name    ?? '')
  const [age, setAge]         = useState(initialData?.age     ?? '')
  const [classId, setClassId] = useState(initialData?.class_id ?? '')
  const [classes, setClasses] = useState([])
  const [error, setError]     = useState('')

  // Fetch class list for the dropdown
  useEffect(() => {
    fetch('/api/classes')
      .then((r) => r.json())
      .then(({ data }) => setClasses(data ?? []))
      .catch(() => {/* silently fail — dropdown will just be empty */})
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!name.trim()) return setError('Name is required.')
    if (!age || parseInt(age) <= 0) return setError('A valid age is required.')

    onSubmit({ name: name.trim(), age: parseInt(age), class_id: classId || null })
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
          placeholder="e.g. Alice Boateng"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Age */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Age
        </label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="e.g. 16"
          min="1"
          max="30"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* Class */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Class (optional)
        </label>
        <select
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">— No class assigned —</option>
          {classes.map((cls) => (
            <option key={cls.class_id} value={cls.class_id}>
              {cls.class_name}
            </option>
          ))}
        </select>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Saving…' : initialData ? 'Update Student' : 'Add Student'}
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
