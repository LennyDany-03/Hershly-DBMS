'use client'
// app/students/[id]/page.jsx
// Edit student page — pre-fills StudentForm with existing data.

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import StudentForm from '@/components/students/StudentForm'

export default function EditStudentPage({ params }) {
  // In Next.js 16, params is a Promise — unwrap with React.use()
  const { id } = use(params)
  const router = useRouter()

  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')

  // Fetch the student to pre-fill the form
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/students')
        const { data } = await res.json()
        const found = (data ?? []).find((s) => String(s.id) === String(id))
        if (!found) throw new Error('Student not found.')
        setStudent(found)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  async function handleUpdate(formData) {
    setSaving(true)
    setError('')
    try {
      const res = await fetch(`/api/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      router.push('/students')
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="max-w-lg space-y-5">
      <div>
        <button
          onClick={() => router.push('/students')}
          className="text-sm text-blue-600 hover:underline mb-3 inline-block"
        >
          ← Back to Students
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Edit Student</h1>
      </div>

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-gray-500 text-sm">Loading student data…</p>
      ) : student ? (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <StudentForm
            initialData={student}
            onSubmit={handleUpdate}
            onCancel={() => router.push('/students')}
            loading={saving}
          />
        </div>
      ) : null}
    </div>
  )
}
