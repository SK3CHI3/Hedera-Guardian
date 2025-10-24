'use client'

import { useState, useEffect } from 'react'
import { DatabaseService, Project, TreeMeasurement, CarbonCredit } from '@/lib/database'

type ProjectWithProfile = Project & { profiles: { full_name: string; organization: string } }
type MeasurementWithRelations = TreeMeasurement & { 
  projects: { name: string; project_type: string }
  profiles: { full_name: string }
}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import ProfileDropdown from '@/components/ProfileDropdown'
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  Filter,
  Search,
  Leaf,
  MapPin,
  Calendar,
  Users,
  BarChart3,
  AlertTriangle
} from 'lucide-react'

interface DashboardStats {
  pendingVerifications: number
  pendingMeasurements: number
  verifiedCredits: number
  totalProjects: number
}

export default function NGODashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    pendingVerifications: 0,
    pendingMeasurements: 0,
    verifiedCredits: 0,
    totalProjects: 0
  })
  const [projects, setProjects] = useState<ProjectWithProfile[]>([])
  const [measurements, setMeasurements] = useState<MeasurementWithRelations[]>([])
  const [credits, setCredits] = useState<CarbonCredit[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'projects' | 'measurements' | 'credits'>('projects')

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [statsData, projectsData, measurementsData, creditsData] = await Promise.all([
        DatabaseService.getDashboardStats('0daddf40-03da-4dca-9e62-9428c106bf5a', 'ngo'),
        DatabaseService.getProjects(),
        DatabaseService.getMeasurements(),
        DatabaseService.getCarbonCredits()
      ])

      setStats(statsData as unknown as DashboardStats)
      setProjects(projectsData as ProjectWithProfile[])
      setMeasurements(measurementsData as MeasurementWithRelations[])
      setCredits(creditsData)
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
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getVerificationColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800 border-green-200'
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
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

  const handleVerifyProject = async (projectId: string, approved: boolean) => {
    try {
      await DatabaseService.updateProject(projectId, {
        status: approved ? 'active' : 'paused',
        verification_status: approved ? 'verified' : 'rejected'
      })
      loadDashboardData()
    } catch (err) {
      console.error('Verification error:', err)
    }
  }

  const handleVerifyMeasurement = async (measurementId: string, approved: boolean) => {
    try {
      // In a real app, this would update the measurement verification status
      console.log('Verifying measurement:', measurementId, approved)
      loadDashboardData()
    } catch (err) {
      console.error('Measurement verification error:', err)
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
      <Navigation userRole="ngo" />
      {/* Header */}
      <div className="bg-white border-b border-gray-200 lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">NGO Partner Dashboard</h1>
              <p className="text-gray-600">Verify projects and approve carbon credit issuances</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex items-center gap-2" onClick={() => window.location.href = '/dashboard/ngo/analytics'}>
                <BarChart3 className="w-4 h-4" />
                Analytics
              </Button>
              <Button className="flex items-center gap-2" onClick={() => setActiveTab('projects')}>
                <Shield className="w-4 h-4" />
                Verify Projects
              </Button>
              <ProfileDropdown 
                userRole="ngo"
                userName="NGO Partner"
                userEmail="ngo@example.com"
                userOrganization="Environmental Foundation"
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
              <CardTitle className="text-sm font-medium text-gray-600">Pending Verifications</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.pendingVerifications}</div>
              <p className="text-xs text-gray-500">
                Projects awaiting review
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Measurements</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.pendingMeasurements}</div>
              <p className="text-xs text-gray-500">
                Data awaiting verification
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Verified Credits</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.verifiedCredits}</div>
              <p className="text-xs text-gray-500">
                Carbon credits verified
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Projects</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalProjects}</div>
              <p className="text-xs text-gray-500">
                Projects in system
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('projects')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'projects'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Projects ({projects.filter(p => p.status === 'planning').length})
              </button>
              <button
                onClick={() => setActiveTab('measurements')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'measurements'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Measurements ({measurements.filter(m => m.verification_status === 'pending').length})
              </button>
              <button
                onClick={() => setActiveTab('credits')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'credits'
                    ? 'border-carbon-500 text-carbon-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Credits ({credits.filter(c => c.status === 'verified').length})
              </button>
            </nav>
          </div>
        </div>

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search projects..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Projects List */}
            <div className="space-y-4">
              {projects.filter(p => p.status === 'planning').map((project) => (
                <Card key={project.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          {getProjectTypeIcon(project.project_type)}
                          <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                          <Badge className={getStatusColor(project.status)}>
                            {project.status}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-600 mb-4">{project.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <MapPin className="w-4 h-4" />
                            {project.location.name}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Calendar className="w-4 h-4" />
                            Start: {new Date(project.start_date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Users className="w-4 h-4" />
                            {project.profiles?.organization}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <div className="text-gray-500">Target Trees</div>
                            <div className="font-semibold">{project.target_trees.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Estimated Carbon</div>
                            <div className="font-semibold">{project.estimated_carbon_sequestration.toFixed(1)} tons</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Project Type</div>
                            <div className="font-semibold">{project.project_type.replace('_', ' ').toUpperCase()}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Community Leader</div>
                            <div className="font-semibold">{project.profiles?.full_name}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-6">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex items-center gap-1"
                          onClick={() => handleVerifyProject(project.id, false)}
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex items-center gap-1"
                          onClick={() => handleVerifyProject(project.id, true)}
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          Review
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {projects.filter(p => p.status === 'planning').length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No pending projects</h3>
                  <p className="text-gray-500">All projects have been reviewed and verified</p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Measurements Tab */}
        {activeTab === 'measurements' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Pending Measurements
                </CardTitle>
                <CardDescription>
                  Review and verify tree measurement data
                </CardDescription>
              </CardHeader>
              <CardContent>
                {measurements.filter(m => m.verification_status === 'pending').length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No pending measurements</h3>
                    <p className="text-gray-500">All measurements have been verified</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {measurements.filter(m => m.verification_status === 'pending').map((measurement) => (
                      <div key={measurement.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Leaf className="w-5 h-5 text-green-600" />
                            <div>
                              <h3 className="font-semibold text-gray-900">
                                Tree {measurement.tree_id} - {measurement.projects?.name}
                              </h3>
                              <p className="text-sm text-gray-500">
                                Measured by {measurement.profiles?.full_name}
                              </p>
                            </div>
                          </div>
                          <Badge className={getVerificationColor(measurement.verification_status)}>
                            {measurement.verification_status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                          <div>
                            <div className="text-gray-500">Height</div>
                            <div className="font-semibold">{measurement.height}m</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Diameter</div>
                            <div className="font-semibold">{measurement.diameter}m</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Health Status</div>
                            <div className="font-semibold capitalize">{measurement.health_status}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">Carbon Sequestered</div>
                            <div className="font-semibold">{measurement.carbon_sequestered}kg</div>
                          </div>
                        </div>

                        {measurement.notes && (
                          <div className="mb-4">
                            <div className="text-gray-500 text-sm mb-1">Notes</div>
                            <div className="text-sm text-gray-700">{measurement.notes}</div>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex items-center gap-1"
                            onClick={() => handleVerifyMeasurement(measurement.id, false)}
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </Button>
                          <Button 
                            size="sm" 
                            className="flex items-center gap-1"
                            onClick={() => handleVerifyMeasurement(measurement.id, true)}
                          >
                            <CheckCircle className="w-4 h-4" />
                            Verify
                          </Button>
                          <Button variant="outline" size="sm" className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Credits Tab */}
        {activeTab === 'credits' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Verified Carbon Credits
                </CardTitle>
                <CardDescription>
                  Carbon credits ready for marketplace
                </CardDescription>
              </CardHeader>
              <CardContent>
                {credits.filter(c => c.status === 'verified').length === 0 ? (
                  <div className="text-center py-8">
                    <Leaf className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No verified credits</h3>
                    <p className="text-gray-500">Verified carbon credits will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {credits.filter(c => c.status === 'verified').map((credit) => (
                      <div key={credit.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Leaf className="w-5 h-5 text-green-600" />
                            <div>
                              <h3 className="font-semibold text-gray-900">{credit.project?.name}</h3>
                              <p className="text-sm text-gray-500">
                                {credit.project?.project_type.replace('_', ' ').toUpperCase()}
                              </p>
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
                            <div className="text-gray-500">Verified Date</div>
                            <div className="font-semibold">
                              {credit.verification_date ? new Date(credit.verification_date).toLocaleDateString() : 'N/A'}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
