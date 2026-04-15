// app/api/teachers/route.js
// GET  /api/teachers  → fetch all teachers
// POST /api/teachers  → insert a new teacher

import { supabase } from '@/lib/supabase'

// GET: Return all teachers ordered by creation date
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('teachers')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// POST: Insert a new teacher
// Body: { name, subject }
export async function POST(request) {
  try {
    const body = await request.json()
    const { name, subject } = body

    if (!name || !subject) {
      return Response.json({ error: 'name and subject are required' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('teachers')
      .insert([{ name, subject }])
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 201 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
