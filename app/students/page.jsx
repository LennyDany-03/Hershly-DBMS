'use client'
// app/students/page.jsx
// Lists all students + button to open Add Student modal.

import { useState, useEffect, useCallback } from 'react'
import Modal from '@/components/ui/Modal'
import StudentForm from '@/components/students/StudentForm'
import StudentTable from '@/components/students/StudentTable'

export default function StudentsPage() {
  const [students, setStudents]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [saving, setSaving]       = useState(false)
  const [deleting, setDeleting]   = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [error, setError]         = useState('')
  const [success, setSuccess]     = useState('')

  // Fetch all students
  const fetchStudents = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/students')
      const { data } = await res.json()
      setStudents(data ?? [])
    } catch {
      setError('Failed to load students.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchStudents() }, [fetchStudents])

  // Add new student
  async function handleAdd(formData) {
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSuccess('Student added successfully.')
      setModalOpen(false)
      fetchStudents()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  // Delete a student
  async function handleDelete(id) {
    if (!confirm('Delete this student? This cannot be undone.')) return
    setDeleting(id)
    setError('')
    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSuccess('Student deleted.')
      fetchStudents()
    } catch (err) {
      setError(err.message)
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Students</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage all enrolled students</p>
        </div>
        <button
          onClick={() => { setError(''); setSuccess(''); setModalOpen(true) }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Add Student
        </button>
      </div>

      {/* Feedback banners */}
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

      {/* Table */}
      {loading ? (
        <p className="text-gray-500 text-sm">Loading students…</p>
      ) : (
        <StudentTable
          students={students}
          onDelete={handleDelete}
          deleting={deleting}
        />
      )}

      {/* Add Student Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Student"
      >
        <StudentForm
          onSubmit={handleAdd}
          onCancel={() => setModalOpen(false)}
          loading={saving}
        />
      </Modal>
    </div>
  )
}
