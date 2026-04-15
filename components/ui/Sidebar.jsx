'use client'
// components/ui/Sidebar.jsx
// Left navigation sidebar with links to all pages.
// Uses usePathname() to highlight the currently active route.

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/',            label: 'Dashboard',  icon: '🏠' },
  { href: '/students',    label: 'Students',   icon: '🎓' },
  { href: '/teachers',    label: 'Teachers',   icon: '👩‍🏫' },
  { href: '/classes',     label: 'Classes',    icon: '🏫' },
  { href: '/attendance',  label: 'Attendance', icon: '📋' },
  { href: '/marks',       label: 'Marks',      icon: '📝' },
  { href: '/report',      label: 'Report',     icon: '📊' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 min-h-screen bg-gray-900 text-white flex flex-col shrink-0">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-gray-700">
        <h1 className="text-lg font-bold tracking-wide text-white">
          SchoolMS
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">Management System</p>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_LINKS.map(({ href, label, icon }) => {
          // Exact match for dashboard, prefix match for everything else
          const isActive =
            href === '/' ? pathname === '/' : pathname.startsWith(href)

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span className="text-base">{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
