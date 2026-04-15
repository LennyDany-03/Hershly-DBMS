// app/api/attendance/route.js
// GET  /api/attendance  → fetch all attendance records with student name
// POST /api/attendance  → insert a new attendance record

import { supabase } from '@/lib/supabase'

// GET: Return all attendance records joined with student name
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        attendance_id,
        date,
        status,
        student_id,
        students ( id, name )
      `)
      .order('date', { ascending: false })

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

// POST: Insert a new attendance record
// Body: { student_id, date, status }
export async function POST(request) {
  try {
    const body = await request.json()
    const { student_id, date, status } = body

    if (!student_id || !date || !status) {
      return Response.json(
        { error: 'student_id, date, and status are required' },
        { status: 400 }
      )
    }

    if (!['Present', 'Absent'].includes(status)) {
      return Response.json(
        { error: 'status must be either Present or Absent' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('attendance')
      .insert([{ student_id: parseInt(student_id), date, status }])
      .select()
      .single()

    if (error) throw error

    return Response.json({ data }, { status: 201 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
