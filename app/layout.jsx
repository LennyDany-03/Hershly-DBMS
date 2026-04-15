// app/layout.jsx
// Root layout — wraps every page with the Sidebar and Navbar.
// Server Component by default; Sidebar is a Client Component internally.

import './globals.css'
import Sidebar from '@/components/ui/Sidebar'
import Navbar from '@/components/ui/Navbar'

export const metadata = {
  title: 'School Management System',
  description: 'Manage students, teachers, classes, attendance and marks.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex h-screen overflow-hidden bg-gray-50 text-gray-900">
        {/* Left sidebar */}
        <Sidebar />

        {/* Main content area */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Top navbar */}
          <Navbar />

          {/* Page content — scrollable */}
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
