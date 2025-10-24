'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Building2, 
  Shield, 
  Settings,
  ArrowRight,
  Leaf,
  BarChart3,
  ShoppingCart
} from 'lucide-react'

interface UserProfile {
  id: string
  email: string
  full_name: string
  role: 'community' | 'corporate' | 'ngo' | 'admin'
  organization: string
  country: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In a real app, you would get the current user from auth context
    // For now, we'll simulate getting user data
    const loadUser = async () => {
      try {
        // Simulate API call to get current user
        // In a real app, this would come from your auth context
        const mockUser: UserProfile = {
          id: 'f3c3b2e3-019c-4182-8ef3-7aaca6d55e8f',
          email: 'test@example.com',
          full_name: 'Test User',
          role: 'community',
          organization: 'Test Organization',
          country: 'Kenya'
        }
        setUser(mockUser)
      } catch (error) {
        console.error('Failed to load user:', error)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [])

  const getRoleInfo = (role: string) => {
    switch (role) {
      case 'community':
        return {
          title: 'Community Leader',
          description: 'Manage your environmental projects and track impact',
          icon: <Leaf className="w-8 h-8 text-green-600" />,
          color: 'bg-green-50 border-green-200',
          features: [
            'Create and manage projects',
            'Submit measurement data',
            'Track carbon sequestration',
            'View project analytics'
          ]
        }
      case 'corporate':
        return {
          title: 'Corporate Buyer',
          description: 'Purchase and manage your carbon credit portfolio',
          icon: <Building2 className="w-8 h-8 text-blue-600" />,
          color: 'bg-blue-50 border-blue-200',
          features: [
            'Browse carbon credit marketplace',
            'Purchase verified credits',
            'Manage portfolio',
            'Track transaction history'
          ]
        }
      case 'ngo':
        return {
          title: 'NGO Partner',
          description: 'Verify projects and approve carbon credit issuances',
          icon: <Shield className="w-8 h-8 text-purple-600" />,
          color: 'bg-purple-50 border-purple-200',
          features: [
            'Verify project submissions',
            'Approve carbon credits',
            'Review measurement data',
            'Monitor project quality'
          ]
        }
      case 'admin':
        return {
          title: 'Platform Admin',
          description: 'Manage platform operations and monitor system health',
          icon: <Settings className="w-8 h-8 text-gray-600" />,
          color: 'bg-gray-50 border-gray-200',
          features: [
            'Monitor all platform activity',
            'Manage users and permissions',
            'View system analytics',
            'Configure platform settings'
          ]
        }
      default:
        return {
          title: 'User',
          description: 'Access your dashboard',
          icon: <Users className="w-8 h-8 text-gray-600" />,
          color: 'bg-gray-50 border-gray-200',
          features: []
        }
    }
  }

  const handleRoleSelect = (role: string) => {
    router.push(`/dashboard/${role}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-48 mx-auto"></div>
        </div>
      </div>
    )
  }

  const roleInfo = user ? getRoleInfo(user.role) : getRoleInfo('community')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Carbon Guardian</h1>
            <p className="text-gray-600 text-lg">
              {user ? `Welcome back, ${user.full_name}` : 'Choose your role to continue'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {user ? (
          // User is logged in - show their specific dashboard
          <div className="max-w-4xl mx-auto">
            <Card className={`${roleInfo.color} border-2`}>
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  {roleInfo.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {roleInfo.title}
                </CardTitle>
                <CardDescription className="text-lg">
                  {roleInfo.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {roleInfo.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-2 h-2 bg-carbon-500 rounded-full"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="text-center">
                  <Button 
                    size="lg" 
                    className="flex items-center gap-2 mx-auto"
                    onClick={() => handleRoleSelect(user.role)}
                  >
                    Access Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          // User not logged in - show role selection
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Role</h2>
              <p className="text-gray-600">Select your role to access the appropriate dashboard</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { role: 'community', title: 'Community Leader', icon: <Leaf className="w-8 h-8 text-green-600" />, color: 'bg-green-50 border-green-200 hover:bg-green-100' },
                { role: 'corporate', title: 'Corporate Buyer', icon: <Building2 className="w-8 h-8 text-blue-600" />, color: 'bg-blue-50 border-blue-200 hover:bg-blue-100' },
                { role: 'ngo', title: 'NGO Partner', icon: <Shield className="w-8 h-8 text-purple-600" />, color: 'bg-purple-50 border-purple-200 hover:bg-purple-100' },
                { role: 'admin', title: 'Platform Admin', icon: <Settings className="w-8 h-8 text-gray-600" />, color: 'bg-gray-50 border-gray-200 hover:bg-gray-100' }
              ].map(({ role, title, icon, color }) => (
                <Card 
                  key={role} 
                  className={`${color} border-2 cursor-pointer transition-all hover:shadow-lg`}
                  onClick={() => handleRoleSelect(role)}
                >
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      {icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {getRoleInfo(role).description}
                    </p>
                    <Button variant="outline" className="w-full">
                      Access Dashboard
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <BarChart3 className="w-8 h-8 text-carbon-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">4</div>
              <div className="text-sm text-gray-500">Active Projects</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">1,800</div>
              <div className="text-sm text-gray-500">Tons CO₂ Sequestered</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <ShoppingCart className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">$99,000</div>
              <div className="text-sm text-gray-500">Credits Traded</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}