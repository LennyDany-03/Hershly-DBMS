'use client'
// app/classes/page.jsx
// Lists classes + form to create a class and assign a teacher.

import { useState, useEffect, useCallback } from 'react'

export default function ClassesPage() {
  const [classes, setClasses]     = useState([])
  const [teachers, setTeachers]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [saving, setSaving]       = useState(false)
  const [deleting, setDeleting]   = useState(null)
  const [error, setError]         = useState('')
  const [success, setSuccess]     = useState('')

  // Form state
  const [className, setClassName] = useState('')
  const [teacherId, setTeacherId] = useState('')

  const fetchClasses = useCallback(async () => {
    setLoading(true)
    try {
      const [classRes, teacherRes] = await Promise.all([
        fetch('/api/classes'),
        fetch('/api/teachers'),
      ])
      const [classJson, teacherJson] = await Promise.all([
        classRes.json(),
        teacherRes.json(),
      ])
      setClasses(classJson.data   ?? [])
      setTeachers(teacherJson.data ?? [])
    } catch {
      setError('Failed to load data.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchClasses() }, [fetchClasses])

  async function handleAdd(e) {
    e.preventDefault()
    if (!className.trim()) return setError('Class name is required.')
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ class_name: className.trim(), teacher_id: teacherId || null }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSuccess('Class created successfully.')
      setClassName('')
      setTeacherId('')
      fetchClasses()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this class? Students will become unassigned.')) return
    setDeleting(id)
    setError('')
    try {
      const res = await fetch(`/api/classes/${id}`, { method: 'DELETE' })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSuccess('Class deleted.')
      fetchClasses()
    } catch (err) {
      setError(err.message)
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Classes</h1>
        <p className="text-sm text-gray-500 mt-0.5">Manage classes and teacher assignments</p>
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
        {/* Add class form */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Create New Class</h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Class Name
              </label>
              <input
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="e.g. Class 10A"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assign Teacher (optional)
              </label>
              <select
                value={teacherId}
                onChange={(e) => setTeacherId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">— No teacher —</option>
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.subject})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {saving ? 'Creating…' : 'Create Class'}
            </button>
          </form>
        </div>

        {/* Classes table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-800 mb-4">All Classes</h2>
          {loading ? (
            <p className="text-gray-500 text-sm">Loading classes…</p>
          ) : classes.length === 0 ? (
            <p className="text-gray-500 text-sm py-6 text-center">
              No classes yet. Create one on the left.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Class</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Teacher</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Subject</th>
                    <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {classes.map((cls) => (
                    <tr key={cls.class_id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-800">{cls.class_name}</td>
                      <td className="px-4 py-3 text-gray-600">
                        {cls.teachers?.name ?? <span className="italic text-gray-400">Unassigned</span>}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {cls.teachers?.subject ?? '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleDelete(cls.class_id)}
                          disabled={deleting === cls.class_id}
                          className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50 transition-colors"
                        >
                          {deleting === cls.class_id ? 'Deleting…' : 'Delete'}
                        </button>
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
