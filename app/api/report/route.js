// app/api/report/route.js
// GET /api/report → fetch the full student_report VIEW
// Returns: student_id, name, avg_marks, attendance_percentage, status
// Only includes students who have at least one mark record (enforced by the VIEW's HAVING clause)

import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('student_report')
      .select('student_id, name, avg_marks, attendance_percentage, status')
      .order('avg_marks', { ascending: false })

    if (error) throw error

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
