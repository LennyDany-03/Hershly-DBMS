// components/ui/Navbar.jsx
// Top navigation bar showing the current page title and a date display.
// This is a Server Component — no interactivity needed.

export default function Navbar() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <p className="text-sm text-gray-500">{today}</p>

      <div className="flex items-center gap-3">
        {/* Placeholder avatar / user indicator */}
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold">
          A
        </div>
        <span className="text-sm text-gray-700 font-medium">Admin</span>
      </div>
    </header>
  )
}
