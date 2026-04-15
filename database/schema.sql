-- database/schema.sql
-- Full schema for the School Management System
-- Run this in the Supabase SQL editor before starting the app

-- ============================================================
-- TABLE: teachers
-- ============================================================
CREATE TABLE IF NOT EXISTS teachers (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  subject     VARCHAR(100) NOT NULL,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- ============================================================
-- TABLE: classes
-- ============================================================
CREATE TABLE IF NOT EXISTS classes (
  class_id    SERIAL PRIMARY KEY,
  class_name  VARCHAR(50) NOT NULL,
  teacher_id  INT REFERENCES teachers(id) ON DELETE SET NULL,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Index for faster teacher lookups on classes
CREATE INDEX IF NOT EXISTS idx_classes_teacher_id ON classes(teacher_id);

-- ============================================================
-- TABLE: students
-- ============================================================
CREATE TABLE IF NOT EXISTS students (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  age         INT NOT NULL,
  class_id    INT REFERENCES classes(class_id) ON DELETE SET NULL,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Index for faster class lookups on students
CREATE INDEX IF NOT EXISTS idx_students_class_id ON students(class_id);

-- ============================================================
-- TABLE: attendance
-- ============================================================
CREATE TABLE IF NOT EXISTS attendance (
  attendance_id  SERIAL PRIMARY KEY,
  student_id     INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  date           DATE NOT NULL,
  status         VARCHAR(10) NOT NULL CHECK (status IN ('Present', 'Absent'))
);

-- Index for faster student lookups on attendance
CREATE INDEX IF NOT EXISTS idx_attendance_student_id ON attendance(student_id);

-- ============================================================
-- TABLE: marks
-- ============================================================
CREATE TABLE IF NOT EXISTS marks (
  mark_id     SERIAL PRIMARY KEY,
  student_id  INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  subject     VARCHAR(100) NOT NULL,
  marks       INT NOT NULL CHECK (marks BETWEEN 0 AND 100)
);

-- Index for faster student lookups on marks
CREATE INDEX IF NOT EXISTS idx_marks_student_id ON marks(student_id);
