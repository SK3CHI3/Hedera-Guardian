'use client'

import { useState, useEffect } from 'react'
import { DatabaseService, Project, CarbonCredit, Transaction, Notification } from '@/lib/database'

type ProjectWithProfile = Project & { profiles: { full_name: string; organization: string } }
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import ProfileDropdown from '@/components/ProfileDropdown'
import { 
  Settings, 
  Users, 
  DollarSign, 
  BarChart3,
  Eye,
  Edit,
  Trash2,
  AlertTriangle,
  Leaf,
  Activity,
  Download
} from 'lucide-react'

interface DashboardStats {
  totalProjects: number
  totalCredits: number
  totalTransactions: number
  totalUsers: number
  totalValue: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    totalCredits: 0,
    totalTransactions: 0,
    totalUsers: 0,
    totalValue: 0
  })
  const [projects, setProjects] = useState<ProjectWithProfile[]>([])
  const [credits, setCredits] = useState<CarbonCredit[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'credits' | 'transactions' | 'users'>('overview')

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [statsData, projectsData, creditsData, transactionsData, notificationsData] = await Promise.all([
        DatabaseService.getDashboardStats('fa40dd65-1ffa-4696-aa0c-9649b3343fc9', 'admin'),
        DatabaseService.getProjects(),
        DatabaseService.getCarbonCredits(),
        DatabaseService.getTransactions(),
        DatabaseService.getNotifications('fa40dd65-1ffa-4696-aa0c-9649b3343fc9')
      ])

      setStats(statsData as unknown as DashboardStats)
      setProjects(projectsData as ProjectWithProfile[])
      setCredits(creditsData)
      setTransactions(transactionsData)
      setNotifications(notificationsData)
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
      console.error('Dashboard error:', err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200'
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'paused': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'planning': return 'bg-gray-100 text-gray-800 border-gray-200'
      case 'verified': return 'bg-green-100 text-green-800 border-green-200'
      case 'sold': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'retired': return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'completed': return 'bg-green-100 text-green-800 border-green-200'
      case 'failed': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getProjectTypeIcon = (type: string) => {
    switch (type) {
      case 'tree_planting': return <Leaf className="w-5 h-5" />
      case 'mangrove_restoration': return <Leaf className="w-5 h-5" />
      default: return <Leaf className="w-5 h-5" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userRole="admin" />
      {/* Header */}
      <div className="bg-white border-b border-gray-200 lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Manage platform operations and monitor system health</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Data
              </Button>
              <Button className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </Button>
              <ProfileDropdown 
                userRole="admin"
                userName="Admin User"
                userEmail="admin@example.com"
                userOrganization="Carbon Guardian"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:ml-64">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Projects</CardTitle>
              <Leaf className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalProjects}</div>
              <p className="text-xs text-gray-500">
                Active projects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Carbon Credits</CardTitle>
              <BarChart3 className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalCredits}</div>
              <p className="text-xs text-gray-500">
                Total credits issued
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Transactions</CardTitle>
              <Activity className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalTransactions}</div>
              <p className="text-xs text-gray-500">
                Completed transactions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
              <Users className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalUsers}</div>
              <p className="text-xs text-gray-500">
                Registered users
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Platform Value</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">${stats.totalValue.toLocaleString()}</div>
              <p className="text-xs text-gray-500">
                Total transaction value
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'projects'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Projects ({projects.length})
              </button>
              <button
                onClick={() => setActiveTab('credits')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'credits'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Credits ({credits.length})
              </button>
              <button
                onClick={() => setActiveTab('transactions')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'transactions'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Transactions ({transactions.length})
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'users'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Users ({stats.totalUsers})
              </button>
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Projects */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="w-5 h-5" />
                  Recent Projects
                </CardTitle>
                <CardDescription>
                  Latest project submissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projects.slice(0, 5).map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getProjectTypeIcon(project.project_type)}
                        <div>
                          <div className="font-medium text-gray-900">{project.name}</div>
                          <div className="text-sm text-gray-500">{project.location.name}</div>
                        </div>
                      </div>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Transactions
                </CardTitle>
                <CardDescription>
                  Latest platform activity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-carbon-100 rounded-full flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-carbon-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {transaction.carbon_credit?.project?.name || 'Unknown Project'}
                          </div>
                          <div className="text-sm text-gray-500">
                            {transaction.amount} tons • ${transaction.price_per_ton}/ton
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">
                          ${transaction.total_amount.toLocaleString()}
                        </div>
                        <Badge className={getStatusColor(transaction.status)}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Notifications */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  System Notifications
                </CardTitle>
                <CardDescription>
                  Platform alerts and updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.slice(0, 3).map((notification) => (
                    <div key={notification.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                      <div className={`w-2 h-2 rounded-full ${
                        notification.type === 'error' ? 'bg-red-500' :
                        notification.type === 'warning' ? 'bg-yellow-500' :
                        notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                      }`}></div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{notification.title}</div>
                        <div className="text-sm text-gray-500">{notification.message}</div>
                      </div>
                      <div className="text-xs text-gray-400">
                        {new Date(notification.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Leaf className="w-5 h-5" />
                All Projects
              </CardTitle>
              <CardDescription>
                Manage and monitor all platform projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getProjectTypeIcon(project.project_type)}
                        <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                        <Badge className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <Edit className="w-4 h-4" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center gap-1 text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">Location</div>
                        <div className="font-semibold">{project.location.name}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Community Leader</div>
                        <div className="font-semibold">{project.profiles?.full_name}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Progress</div>
                        <div className="font-semibold">
                          {project.planted_trees} / {project.target_trees} trees
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500">Carbon Sequestered</div>
                        <div className="font-semibold">{project.verified_carbon_sequestration.toFixed(1)} tons</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Credits Tab */}
        {activeTab === 'credits' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                All Carbon Credits
              </CardTitle>
              <CardDescription>
                Monitor carbon credit issuance and trading
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {credits.map((credit) => (
                  <div key={credit.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Leaf className="w-5 h-5 text-green-600" />
                        <div>
                          <h3 className="font-semibold text-gray-900">{credit.project?.name}</h3>
                          <p className="text-sm text-gray-500">Token: {credit.token_id}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(credit.status)}>
                        {credit.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">Amount</div>
                        <div className="font-semibold">{credit.amount} tons</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Price per ton</div>
                        <div className="font-semibold">${credit.price_per_ton}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Total Value</div>
                        <div className="font-semibold">${(credit.amount * credit.price_per_ton).toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Created</div>
                        <div className="font-semibold">{new Date(credit.created_at).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                All Transactions
              </CardTitle>
              <CardDescription>
                Monitor platform transaction activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-carbon-100 rounded-full flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-carbon-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {transaction.carbon_credit?.project?.name || 'Unknown Project'}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Transaction ID: {transaction.id.slice(0, 8)}...
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">Amount</div>
                        <div className="font-semibold">{transaction.amount} tons</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Price per ton</div>
                        <div className="font-semibold">${transaction.price_per_ton}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Total Amount</div>
                        <div className="font-semibold">${transaction.total_amount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Date</div>
                        <div className="font-semibold">{new Date(transaction.created_at).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                User Management
              </CardTitle>
              <CardDescription>
                Manage platform users and permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">User Management</h3>
                <p className="text-gray-500 mb-4">User management features coming soon</p>
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure User Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
