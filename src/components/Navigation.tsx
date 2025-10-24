'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { 
  Home,
  Leaf,
  Building2,
  Shield,
  Settings,
  BarChart3,
  Package,
  Activity,
  Users,
  Menu,
  X
} from 'lucide-react'

interface NavigationProps {
  userRole: 'community' | 'corporate' | 'ngo' | 'admin'
}

export default function Navigation({ userRole }: NavigationProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const getNavigationItems = () => {
    switch (userRole) {
      case 'community':
        return [
          { name: 'Dashboard', href: '/dashboard/community', icon: Home },
          { name: 'Projects', href: '/dashboard/community/projects', icon: Leaf },
          { name: 'Measurements', href: '/dashboard/community/measurements', icon: Activity },
          { name: 'Analytics', href: '/dashboard/community/analytics', icon: BarChart3 },
        ]
      case 'corporate':
        return [
          { name: 'Dashboard', href: '/dashboard/corporate', icon: Home },
          { name: 'Marketplace', href: '/dashboard/corporate/marketplace', icon: Building2 },
          { name: 'Portfolio', href: '/dashboard/corporate/portfolio', icon: Package },
          { name: 'Analytics', href: '/dashboard/corporate/analytics', icon: BarChart3 },
        ]
      case 'ngo':
        return [
          { name: 'Dashboard', href: '/dashboard/ngo', icon: Home },
          { name: 'Projects', href: '/dashboard/ngo/projects', icon: Leaf },
          { name: 'Measurements', href: '/dashboard/ngo/measurements', icon: Activity },
          { name: 'Credits', href: '/dashboard/ngo/credits', icon: Package },
          { name: 'Analytics', href: '/dashboard/ngo/analytics', icon: BarChart3 },
        ]
      case 'admin':
        return [
          { name: 'Dashboard', href: '/dashboard/admin', icon: Home },
          { name: 'Projects', href: '/dashboard/admin/projects', icon: Leaf },
          { name: 'Credits', href: '/dashboard/admin/credits', icon: Package },
          { name: 'Transactions', href: '/dashboard/admin/transactions', icon: Activity },
          { name: 'Users', href: '/dashboard/admin/users', icon: Users },
          { name: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
        ]
      default:
        return []
    }
  }

  const navigationItems = getNavigationItems()

  const isActive = (href: string) => {
    if (href === '/dashboard/community' || href === '/dashboard/corporate' || href === '/dashboard/ngo' || href === '/dashboard/admin') {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-white shadow-lg"
        >
          {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-40 transform transition-transform duration-300 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-carbon-600 rounded-lg flex items-center justify-center text-white font-bold">
              CG
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Carbon Guardian</h1>
              <p className="text-xs text-gray-500 capitalize">{userRole} Dashboard</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.name}
                  variant={isActive(item.href) ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    isActive(item.href) 
                      ? 'bg-carbon-600 text-white hover:bg-carbon-700' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  onClick={() => {
                    router.push(item.href)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  {item.name}
                </Button>
              )
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <Button
              variant="ghost"
              className="w-full justify-start text-gray-600 hover:text-gray-900"
              onClick={() => router.push('/auth/login')}
            >
              <Settings className="w-4 h-4 mr-3" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

