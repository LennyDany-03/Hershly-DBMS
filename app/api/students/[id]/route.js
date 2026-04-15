// app/api/students/[id]/route.js
// PUT    /api/students/:id  → update a student by id
// DELETE /api/students/:id  → delete a student by id

import { supabase } from '@/lib/supabase'

// PUT: Update student fields by id
// Body: { name, age, class_id }
export async function PUT(request, { params }) {
  try {
    // In Next.js 16, params is a Promise — must be awaited
    const { id } = await params
    const body = await request.json()
    const { name, age, class_id } = body

    const { data, error } = await supabase
      .from('students')
      .update({ name, age: parseInt(age), class_id: class_id || null })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// DELETE: Remove a student by id (cascades to marks and attendance)
export async function DELETE(_request, { params }) {
  try {
    const { id } = await params

    const { error } = await supabase
      .from('students')
      .delete()
      .eq('id', id)

    if (error) throw error

    return Response.json({ message: 'Student deleted successfully' }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
