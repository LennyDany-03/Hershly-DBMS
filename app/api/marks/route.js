// app/api/marks/route.js
// GET  /api/marks  → fetch all marks records with student name
// POST /api/marks  → insert a new marks record

import { supabase } from '@/lib/supabase'

// GET: Return all mark records joined with student name
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('marks')
      .select(`
        mark_id,
        subject,
        marks,
        student_id,
        students ( id, name )
      `)
      .order('mark_id', { ascending: false })

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// POST: Insert a new marks record
// Body: { student_id, subject, marks }
export async function POST(request) {
  try {
    const body = await request.json()
    const { student_id, subject, marks } = body

    if (!student_id || !subject || marks === undefined || marks === null) {
      return Response.json(
        { error: 'student_id, subject, and marks are required' },
        { status: 400 }
      )
    }

    const numericMarks = parseInt(marks)
    if (numericMarks < 0 || numericMarks > 100) {
      return Response.json(
        { error: 'marks must be between 0 and 100' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('marks')
      .insert([{ student_id: parseInt(student_id), subject, marks: numericMarks }])
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 201 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
