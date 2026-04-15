// app/api/students/route.js
// GET  /api/students  → fetch all students with their class name
// POST /api/students  → insert a new student

import { supabase } from '@/lib/supabase'

// GET: Return all students joined with their class name
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('students')
      .select(`
        id,
        name,
        age,
        created_at,
        class_id,
        classes ( class_name )
      `)
      .order('created_at', { ascending: false })

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// POST: Insert a new student
// Body: { name, age, class_id }
export async function POST(request) {
  try {
    const body = await request.json()
    const { name, age, class_id } = body

    if (!name || !age) {
      return Response.json({ error: 'name and age are required' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('students')
      .insert([{ name, age: parseInt(age), class_id: class_id || null }])
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 201 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
