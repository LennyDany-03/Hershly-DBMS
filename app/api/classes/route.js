// app/api/classes/route.js
// GET  /api/classes  → fetch all classes joined with teacher name
// POST /api/classes  → insert a new class with optional teacher assignment

import { supabase } from '@/lib/supabase'

// GET: Return all classes with their assigned teacher
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('classes')
      .select(`
        class_id,
        class_name,
        created_at,
        teacher_id,
        teachers ( id, name, subject )
      `)
      .order('created_at', { ascending: false })

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// POST: Insert a new class
// Body: { class_name, teacher_id }
export async function POST(request) {
  try {
    const body = await request.json()
    const { class_name, teacher_id } = body

    if (!class_name) {
      return Response.json({ error: 'class_name is required' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('classes')
      .insert([{ class_name, teacher_id: teacher_id || null }])
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 201 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
