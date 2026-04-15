'use client'
// components/teachers/TeacherTable.jsx
// Renders the teachers list table with Edit and Delete actions.

import { useRouter } from 'next/navigation'

/**
 * @param {{
 *   teachers: Array<{ id: number, name: string, subject: string }>,
 *   onDelete: (id: number) => void,
 *   deleting: number|null
 * }} props
 */
export default function TeacherTable({ teachers, onDelete, deleting }) {
  const router = useRouter()

  if (!teachers || teachers.length === 0) {
    return (
      <p className="text-gray-500 text-sm py-6 text-center">
        No teachers found. Add one to get started.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">#</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Name</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Subject</th>
            <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {teachers.map((teacher, idx) => (
            <tr key={teacher.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-gray-400">{idx + 1}</td>
              <td className="px-4 py-3 font-medium text-gray-800">{teacher.name}</td>
              <td className="px-4 py-3 text-gray-600">{teacher.subject}</td>
              <td className="px-4 py-3 text-right space-x-2">
                <button
                  onClick={() => router.push(`/teachers/${teacher.id}`)}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(teacher.id)}
                  disabled={deleting === teacher.id}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50 transition-colors"
                >
                  {deleting === teacher.id ? 'Deleting…' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
