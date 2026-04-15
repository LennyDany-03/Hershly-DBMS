'use client'
// app/marks/page.jsx
// Enter student marks per subject.

import { useState, useEffect, useCallback } from 'react'
import MarksForm from '@/components/marks/MarksForm'

export default function MarksPage() {
  const [records, setRecords]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')

  const fetchRecords = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/marks')
      const { data } = await res.json()
      setRecords(data ?? [])
    } catch {
      setError('Failed to load marks.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchRecords() }, [fetchRecords])

  async function handleSubmit(formData) {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('/api/marks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSuccess('Marks added successfully.')
      fetchRecords()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Marks</h1>
        <p className="text-sm text-gray-500 mt-0.5">Enter student marks per subject</p>
      </div>

      {/* Feedback */}
      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </p>
      )}
      {success && (
        <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-2">
          {success}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Entry form */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Add Marks</h2>
          <MarksForm onSubmit={handleSubmit} loading={saving} />
        </div>

        {/* Recent marks */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Recent Entries</h2>
          {loading ? (
            <p className="text-gray-500 text-sm">Loading marks…</p>
          ) : records.length === 0 ? (
            <p className="text-gray-500 text-sm py-6 text-center">
              No marks entered yet.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Student</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Subject</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {records.map((r) => (
                    <tr key={r.mark_id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-800">
                        {r.students?.name ?? '—'}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{r.subject}</td>
                      <td className="px-4 py-3 text-gray-600">
                        {/* Simple color hint for low marks */}
                        <span className={r.marks < 40 ? 'text-red-600 font-semibold' : ''}>
                          {r.marks}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
