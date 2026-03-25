'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  BarChart3,
  Users,
  Gamepad2,
  Play,
  Settings,
  TrendingUp,
  MessageSquare,
  CreditCard,
  Shield,
  Forward,
  Clock,
  LayoutDashboard,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'User Dashboard', href: '/dashboard/users', icon: Users },
  { name: 'Games', href: '/dashboard/games', icon: Gamepad2 },
  { name: 'Live Games', href: '/dashboard/live-games', icon: Play },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  { name: 'Statistics', href: '/dashboard/statistics', icon: TrendingUp },
  { name: 'Support Tickets', href: '/dashboard/support', icon: MessageSquare },
  { name: 'Payment', href: '/dashboard/payment', icon: CreditCard },
  { name: 'Admin Games', href: '/dashboard/admin-games', icon: Shield },
  { name: 'Admin Forward', href: '/dashboard/admin-forward', icon: Forward },
  { name: 'Pending', href: '/dashboard/pending', icon: Clock },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-white shadow-lg">
      {/* Logo */}
      <div className="flex h-16 items-center justify-center border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
            <Gamepad2 className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">Ludo Admin</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 transition-colors',
                  isActive
                    ? 'text-purple-700'
                    : 'text-gray-400 group-hover:text-gray-500'
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* User Info */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center">
            <span className="text-sm font-medium text-white">A</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">admin@ludo.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}