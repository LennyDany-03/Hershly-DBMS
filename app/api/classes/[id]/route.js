// app/api/classes/[id]/route.js
// PUT    /api/classes/:id  → update a class by id
// DELETE /api/classes/:id  → delete a class by id

import { supabase } from '@/lib/supabase'

// PUT: Update class name and/or assigned teacher
// Body: { class_name, teacher_id }
export async function PUT(request, { params }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { class_name, teacher_id } = body

    const { data, error } = await supabase
      .from('classes')
      .update({ class_name, teacher_id: teacher_id || null })
      .eq('class_id', id)
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// DELETE: Remove a class by id (students.class_id → SET NULL)
export async function DELETE(_request, { params }) {
  try {
    const { id } = await params

    const { error } = await supabase
      .from('classes')
      .delete()
      .eq('class_id', id)

    if (error) throw error

    return Response.json({ message: 'Class deleted successfully' }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
