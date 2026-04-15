// app/page.jsx
// Dashboard page — Server Component.
// Queries Supabase directly (no self-fetch needed for server-side rendering).

import { supabase } from '@/lib/supabase'
import StatsCard from '@/components/dashboard/StatsCard'
import PerformanceTable from '@/components/dashboard/PerformanceTable'

async function getDashboardData() {
  const [
    { count: studentCount },
    { count: teacherCount },
    { count: classCount },
    { data: report },
  ] = await Promise.all([
    supabase.from('students').select('*', { count: 'exact', head: true }),
    supabase.from('teachers').select('*', { count: 'exact', head: true }),
    supabase.from('classes').select('*',  { count: 'exact', head: true }),
    supabase
      .from('student_report')
      .select('student_id, name, avg_marks, attendance_percentage, status')
      .order('avg_marks', { ascending: false }),
  ])

  return {
    studentCount: studentCount ?? 0,
    teacherCount: teacherCount ?? 0,
    classCount:   classCount   ?? 0,
    report:       report       ?? [],
  }
}

export default async function DashboardPage() {
  const { studentCount, teacherCount, classCount, report } = await getDashboardData()

  const atRiskCount = report.filter((r) => r.status === 'At Risk').length
  const top5        = report.slice(0, 5)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Overview of your school&apos;s performance
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Students"
          value={studentCount}
          color="blue"
          icon="🎓"
        />
        <StatsCard
          title="Total Teachers"
          value={teacherCount}
          color="green"
          icon="👩‍🏫"
        />
        <StatsCard
          title="Total Classes"
          value={classCount}
          color="purple"
          icon="🏫"
        />
        <StatsCard
          title="Students At Risk"
          value={atRiskCount}
          color="red"
          icon="⚠️"
        />
      </div>

      {/* Top 5 performance table */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Top 5 Student Performance
        </h2>
        <PerformanceTable data={top5} />
      </div>
    </div>
  )
}
