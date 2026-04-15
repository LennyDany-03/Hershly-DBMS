-- database/seed.sql
-- Sample data for the School Management System
-- Run this AFTER schema.sql and views.sql in the Supabase SQL editor

-- ============================================================
-- Teachers (3 teachers)
-- ============================================================
INSERT INTO teachers (name, subject) VALUES
  ('Mr. James Osei',    'Mathematics'),
  ('Ms. Abena Mensah',  'Science'),
  ('Mr. Kwame Asante',  'English');

-- ============================================================
-- Classes (3 classes, each assigned to a teacher)
-- ============================================================
INSERT INTO classes (class_name, teacher_id) VALUES
  ('Class 10A', 1),  -- Mathematics teacher
  ('Class 10B', 2),  -- Science teacher
  ('Class 10C', 3);  -- English teacher

-- ============================================================
-- Students (5 students spread across classes)
-- ============================================================
INSERT INTO students (name, age, class_id) VALUES
  ('Alice Boateng',   16, 1),   -- Class 10A
  ('Ben Darko',       15, 1),   -- Class 10A
  ('Clara Nkrumah',   17, 2),   -- Class 10B
  ('David Ofori',     16, 2),   -- Class 10B
  ('Esi Agyemang',    15, 3);   -- Class 10C

-- ============================================================
-- Attendance records (mix of Present/Absent per student)
-- Dates cover a 5-day period to create varied percentages
-- ============================================================

-- Alice: 5/5 present → 100% → Good (if marks are fine)
INSERT INTO attendance (student_id, date, status) VALUES
  (1, '2024-01-15', 'Present'),
  (1, '2024-01-16', 'Present'),
  (1, '2024-01-17', 'Present'),
  (1, '2024-01-18', 'Present'),
  (1, '2024-01-19', 'Present');

-- Ben: 3/5 present → 60% → Low Attendance
INSERT INTO attendance (student_id, date, status) VALUES
  (2, '2024-01-15', 'Present'),
  (2, '2024-01-16', 'Absent'),
  (2, '2024-01-17', 'Present'),
  (2, '2024-01-18', 'Absent'),
  (2, '2024-01-19', 'Present');

-- Clara: 4/5 present → 80% → Good (if marks fine)
INSERT INTO attendance (student_id, date, status) VALUES
  (3, '2024-01-15', 'Present'),
  (3, '2024-01-16', 'Present'),
  (3, '2024-01-17', 'Absent'),
  (3, '2024-01-18', 'Present'),
  (3, '2024-01-19', 'Present');

-- David: 5/5 present → 100% → At Risk (marks are low)
INSERT INTO attendance (student_id, date, status) VALUES
  (4, '2024-01-15', 'Present'),
  (4, '2024-01-16', 'Present'),
  (4, '2024-01-17', 'Present'),
  (4, '2024-01-18', 'Present'),
  (4, '2024-01-19', 'Present');

-- Esi: 2/5 present → 40% → Low Attendance
INSERT INTO attendance (student_id, date, status) VALUES
  (5, '2024-01-15', 'Absent'),
  (5, '2024-01-16', 'Present'),
  (5, '2024-01-17', 'Absent'),
  (5, '2024-01-18', 'Absent'),
  (5, '2024-01-19', 'Present');

-- ============================================================
-- Marks (2-3 subjects per student)
-- Designed so each student falls into a different status:
--   Alice  → Good        (avg ~80, attendance 100%)
--   Ben    → Low Attend  (avg ~75, attendance 60%)
--   Clara  → Good        (avg ~70, attendance 80%)
--   David  → At Risk     (avg ~30, attendance 100%)
--   Esi    → Low Attend  (avg ~65, attendance 40%)
-- ============================================================

-- Alice (Good)
INSERT INTO marks (student_id, subject, marks) VALUES
  (1, 'Mathematics', 85),
  (1, 'Science',     78),
  (1, 'English',     82);

-- Ben (Low Attendance)
INSERT INTO marks (student_id, subject, marks) VALUES
  (2, 'Mathematics', 72),
  (2, 'Science',     78),
  (2, 'English',     74);

-- Clara (Good)
INSERT INTO marks (student_id, subject, marks) VALUES
  (3, 'Mathematics', 68),
  (3, 'Science',     74),
  (3, 'English',     70);

-- David (At Risk)
INSERT INTO marks (student_id, subject, marks) VALUES
  (4, 'Mathematics', 28),
  (4, 'Science',     32),
  (4, 'English',     35);

-- Esi (Low Attendance)
INSERT INTO marks (student_id, subject, marks) VALUES
  (5, 'Mathematics', 65),
  (5, 'Science',     68),
  (5, 'English',     62);
