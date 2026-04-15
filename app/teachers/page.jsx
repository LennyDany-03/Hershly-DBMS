'use client'
// app/teachers/page.jsx
// Lists all teachers + button to open Add Teacher modal.

import { useState, useEffect, useCallback } from 'react'
import Modal from '@/components/ui/Modal'
import TeacherForm from '@/components/teachers/TeacherForm'
import TeacherTable from '@/components/teachers/TeacherTable'

export default function TeachersPage() {
  const [teachers, setTeachers]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [saving, setSaving]       = useState(false)
  const [deleting, setDeleting]   = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [error, setError]         = useState('')
  const [success, setSuccess]     = useState('')

  const fetchTeachers = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/teachers')
      const { data } = await res.json()
      setTeachers(data ?? [])
    } catch {
      setError('Failed to load teachers.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchTeachers() }, [fetchTeachers])

  async function handleAdd(formData) {
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/teachers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSuccess('Teacher added successfully.')
      setModalOpen(false)
      fetchTeachers()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this teacher? Classes will become unassigned.')) return
    setDeleting(id)
    setError('')
    try {
      const res = await fetch(`/api/teachers/${id}`, { method: 'DELETE' })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSuccess('Teacher deleted.')
      fetchTeachers()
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
          <h1 className="text-2xl font-bold text-gray-800">Teachers</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage teaching staff</p>
        </div>
        <button
          onClick={() => { setError(''); setSuccess(''); setModalOpen(true) }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Add Teacher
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
        <p className="text-gray-500 text-sm">Loading teachers…</p>
      ) : (
        <TeacherTable
          teachers={teachers}
          onDelete={handleDelete}
          deleting={deleting}
        />
      )}

      {/* Add Teacher Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Teacher"
      >
        <TeacherForm
          onSubmit={handleAdd}
          onCancel={() => setModalOpen(false)}
          loading={saving}
        />
      </Modal>
    </div>
  )
}
