// app/api/teachers/[id]/route.js
// PUT    /api/teachers/:id  → update a teacher by id
// DELETE /api/teachers/:id  → delete a teacher by id

import { supabase } from '@/lib/supabase'

// PUT: Update teacher fields by id
// Body: { name, subject }
export async function PUT(request, { params }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { name, subject } = body

    const { data, error } = await supabase
      .from('teachers')
      .update({ name, subject })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// DELETE: Remove a teacher by id (classes.teacher_id → SET NULL)
export async function DELETE(_request, { params }) {
  try {
    const { id } = await params

    const { error } = await supabase
      .from('teachers')
      .delete()
      .eq('id', id)

    if (error) throw error

    return Response.json({ message: 'Teacher deleted successfully' }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
