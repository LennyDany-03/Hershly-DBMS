'use client'
// app/teachers/[id]/page.jsx
// Edit teacher page — pre-fills TeacherForm with existing data.

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import TeacherForm from '@/components/teachers/TeacherForm'

export default function EditTeacherPage({ params }) {
  const { id } = use(params)
  const router = useRouter()

  const [teacher, setTeacher] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/teachers')
        const { data } = await res.json()
        const found = (data ?? []).find((t) => String(t.id) === String(id))
        if (!found) throw new Error('Teacher not found.')
        setTeacher(found)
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
      const res = await fetch(`/api/teachers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      router.push('/teachers')
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="max-w-lg space-y-5">
      <div>
        <button
          onClick={() => router.push('/teachers')}
          className="text-sm text-blue-600 hover:underline mb-3 inline-block"
        >
          ← Back to Teachers
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Edit Teacher</h1>
      </div>

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-gray-500 text-sm">Loading teacher data…</p>
      ) : teacher ? (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <TeacherForm
            initialData={teacher}
            onSubmit={handleUpdate}
            onCancel={() => router.push('/teachers')}
            loading={saving}
          />
        </div>
      ) : null}
    </div>
  )
}
