'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, MessageSquare, Phone } from 'lucide-react'

export default function Header() {
  const pathname = usePathname()

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Chat', path: '/chat', icon: MessageSquare },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2 text-white shadow-md">
            <Phone size={18} className="sm:size-5" />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl dark:text-white">
            Next<span className="text-blue-600">Connect</span>
          </h1>
        </div>

        {/* Navigation Section */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`group relative flex items-center gap-2 rounded-xl px-3 py-2 transition-all duration-200 sm:px-4 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
                }`}
              >
                <item.icon
                  size={18}
                  className={`${isActive ? 'scale-110' : 'group-hover:scale-110'} transition-transform`}
                />

                {/* Responsive Label: Hidden on mobile, flex on sm (640px+) */}
                <span className="hidden text-sm font-semibold sm:block">
                  {item.name}
                </span>

                {/* Mobile Active Indicator Dot */}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white sm:hidden" />
                )}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
