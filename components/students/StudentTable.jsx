'use client'
// components/students/StudentTable.jsx
// Renders the students list table with Edit and Delete actions.

import { useRouter } from 'next/navigation'

/**
 * @param {{
 *   students: Array<{ id: number, name: string, age: number, classes: { class_name: string }|null }>,
 *   onDelete: (id: number) => void,
 *   deleting: number|null
 * }} props
 */
export default function StudentTable({ students, onDelete, deleting }) {
  const router = useRouter()

  if (!students || students.length === 0) {
    return (
      <p className="text-gray-500 text-sm py-6 text-center">
        No students found. Add one to get started.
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
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Age</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Class</th>
            <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {students.map((student, idx) => (
            <tr key={student.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-gray-400">{idx + 1}</td>
              <td className="px-4 py-3 font-medium text-gray-800">{student.name}</td>
              <td className="px-4 py-3 text-gray-600">{student.age}</td>
              <td className="px-4 py-3 text-gray-600">
                {student.classes?.class_name ?? (
                  <span className="italic text-gray-400">Unassigned</span>
                )}
              </td>
              <td className="px-4 py-3 text-right space-x-2">
                <button
                  onClick={() => router.push(`/students/${student.id}`)}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(student.id)}
                  disabled={deleting === student.id}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50 transition-colors"
                >
                  {deleting === student.id ? 'Deleting…' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
