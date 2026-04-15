-- database/views.sql
-- Student report VIEW for the School Management System
-- Run this AFTER schema.sql in the Supabase SQL editor

CREATE OR REPLACE VIEW student_report AS
SELECT
  s.id AS student_id,
  s.name,

  -- Average marks across all subjects for the student
  ROUND(AVG(m.marks)::numeric, 1) AS avg_marks,

  -- Attendance percentage: present days / total days * 100
  ROUND(
    COUNT(CASE WHEN a.status = 'Present' THEN 1 END) * 100.0
    / NULLIF(COUNT(a.attendance_id), 0),
    1
  ) AS attendance_percentage,

  -- Status logic based on attendance and marks
  CASE
    WHEN (
      COUNT(CASE WHEN a.status = 'Present' THEN 1 END) * 100.0
      / NULLIF(COUNT(a.attendance_id), 0)
    ) < 75 THEN 'Low Attendance'
    WHEN AVG(m.marks) < 40 THEN 'At Risk'
    ELSE 'Good'
  END AS status

FROM students s
-- Join marks (student must have at least one mark record)
INNER JOIN marks m ON m.student_id = s.id
-- Left join attendance so students without records still show (with NULL pct)
LEFT JOIN attendance a ON a.student_id = s.id

GROUP BY s.id, s.name

-- Only include students who have at least 1 mark record
HAVING COUNT(m.mark_id) > 0;
