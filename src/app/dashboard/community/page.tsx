'use client'

import { useState, useEffect, useCallback } from 'react'
import { DatabaseService, Project, TreeMeasurement } from '@/lib/database'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import ProfileDropdown from '@/components/ProfileDropdown'
import { 
  Trees, 
  TrendingUp, 
  Activity, 
  Clock, 
  MapPin, 
  Calendar,
  Plus,
  Eye,
  Edit,
  BarChart3,
  Leaf
} from 'lucide-react'

interface DashboardStats {
  totalProjects: number
  activeProjects: number
  totalTrees: number
  totalCarbon: number
  pendingMeasurements: number
}

export default function CommunityDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    activeProjects: 0,
    totalTrees: 0,
    totalCarbon: 0,
    pendingMeasurements: 0
  })
  const [projects, setProjects] = useState<Project[]>([])
  const [recentMeasurements, setRecentMeasurements] = useState<TreeMeasurement[]>([])
  const [loading, setLoading] = useState(true)

  const loadDashboardData = useCallback(async () => {
    try {
      setLoading(true)
      const [statsData, projectsData, measurementsData] = await Promise.all([
        DatabaseService.getDashboardStats('f3c3b2e3-019c-4182-8ef3-7aaca6d55e8f', 'community'),
        DatabaseService.getProjects('f3c3b2e3-019c-4182-8ef3-7aaca6d55e8f'),
        DatabaseService.getMeasurements()
      ])

      setStats(statsData as unknown as DashboardStats)
      setProjects(projectsData)
      
      // Get recent measurements for user's projects
      const userProjectIds = projectsData.map(p => p.id)
      const userMeasurements = measurementsData.filter(m => 
        userProjectIds.includes(m.project_id)
      ).slice(0, 5)
      setRecentMeasurements(userMeasurements)
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
      console.error('Dashboard error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadDashboardData()
  }, [loadDashboardData])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200'
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'paused': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'planning': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getProjectTypeIcon = (type: string) => {
    switch (type) {
      case 'tree_planting': return <Trees className="w-5 h-5" />
      case 'mangrove_restoration': return <Leaf className="w-5 h-5" />
      default: return <Trees className="w-5 h-5" />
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
      <Navigation userRole="community" />
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Community Dashboard</h1>
              <p className="text-gray-600">Manage your environmental projects and track impact</p>
            </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="flex items-center gap-2" onClick={() => window.location.href = '/dashboard/community/analytics'}>
                  <BarChart3 className="w-4 h-4" />
                  Analytics
                </Button>
                <Button className="flex items-center gap-2" onClick={() => window.location.href = '/dashboard/community/projects'}>
                  <Plus className="w-4 h-4" />
                  New Project
                </Button>
                <ProfileDropdown 
                  userRole="community"
                  userName="Test User"
                  userEmail="test@example.com"
                  userOrganization="Test Organization"
                />
              </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:ml-64">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Projects</CardTitle>
              <Trees className="h-4 w-4 text-carbon-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalProjects}</div>
              <p className="text-xs text-gray-500">
                {stats.activeProjects} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Trees Planted</CardTitle>
              <Leaf className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalTrees.toLocaleString()}</div>
              <p className="text-xs text-gray-500">
                Across all projects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Carbon Sequestered</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalCarbon.toFixed(1)}</div>
              <p className="text-xs text-gray-500">
                Tons of CO₂
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Measurements</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.pendingMeasurements}</div>
              <p className="text-xs text-gray-500">
                Awaiting verification
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trees className="w-5 h-5" />
                  Your Projects
                </CardTitle>
                <CardDescription>
                  Manage and monitor your environmental projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                {projects.length === 0 ? (
                  <div className="text-center py-8">
                    <Trees className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
                    <p className="text-gray-500 mb-4">Start your first environmental project today</p>
                    <Button className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Create Project
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              {getProjectTypeIcon(project.project_type)}
                              <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                              <Badge className={getStatusColor(project.status)}>
                                {project.status}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-3">{project.description}</p>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {project.location.name}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                Started {new Date(project.start_date).toLocaleDateString()}
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <div className="text-gray-500">Progress</div>
                                <div className="font-semibold">
                                  {project.planted_trees} / {project.target_trees} trees
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                  <div 
                                    className="bg-carbon-600 h-2 rounded-full" 
                                    style={{ 
                                      width: `${Math.min((project.planted_trees / project.target_trees) * 100, 100)}%` 
                                    }}
                                  ></div>
                                </div>
                              </div>
                              <div>
                                <div className="text-gray-500">Carbon Sequestered</div>
                                <div className="font-semibold">{project.verified_carbon_sequestration.toFixed(1)} tons</div>
                              </div>
                              <div>
                                <div className="text-gray-500">Target</div>
                                <div className="font-semibold">{project.estimated_carbon_sequestration.toFixed(1)} tons</div>
                              </div>
                            </div>
                          </div>
                          
                        <div className="flex gap-2 ml-4">
                          <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={() => window.location.href = `/dashboard/community/projects/${project.id}`}>
                            <Eye className="w-4 h-4" />
                            View
                          </Button>
                          <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={() => window.location.href = `/dashboard/community/projects/${project.id}/edit`}>
                            <Edit className="w-4 h-4" />
                            Edit
                          </Button>
                        </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Measurements
                </CardTitle>
                <CardDescription>
                  Latest tree growth data submissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recentMeasurements.length === 0 ? (
                  <div className="text-center py-6">
                    <Activity className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">No recent measurements</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentMeasurements.map((measurement) => (
                      <div key={measurement.id} className="border-l-4 border-carbon-200 pl-4 py-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-900">
                            Tree {measurement.tree_id}
                          </span>
                          <Badge 
                            className={
                              measurement.verification_status === 'verified' 
                                ? 'bg-green-100 text-green-800' 
                                : measurement.verification_status === 'rejected'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }
                          >
                            {measurement.verification_status}
                          </Badge>
                        </div>
                        <div className="text-xs text-gray-500">
                          Height: {measurement.height}m | Carbon: {measurement.carbon_sequestered}kg
                        </div>
                        <div className="text-xs text-gray-400">
                          {new Date(measurement.measurement_date).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/dashboard/community/measurements'}>
                  <Plus className="w-4 h-4 mr-2" />
                  Submit Measurement
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/dashboard/community/analytics'}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/dashboard/community/projects'}>
                  <Edit className="w-4 h-4 mr-2" />
                  Update Project
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}