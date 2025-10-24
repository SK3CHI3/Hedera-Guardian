'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import { TreePine, MapPin, Calendar, Shield, TrendingUp, Users } from 'lucide-react'
import { formatCurrency, formatNumber } from '@/lib/utils'

// Mock data for projects
const mockProjects = [
  {
    id: 'project_1',
    name: 'Lamu Mangrove Restoration',
    type: 'mangrove_restoration',
    location: 'Lamu, Kenya',
    status: 'active',
    trees_planted: 5000,
    target_trees: 10000,
    carbon_sequestered: 125.5,
    start_date: '2024-01-15',
    end_date: '2024-12-31',
    community_leader: 'Sarah Mwangi',
    verification_status: 'verified',
    funding_goal: 50000,
    funds_raised: 35000,
    description: 'Restoring mangrove ecosystems in Lamu County to combat climate change and protect coastal communities.',
    methodology: 'REDD+',
    verification_body: 'Gold Standard',
    last_measurement: '2024-03-15',
    next_measurement: '2024-04-15'
  },
  {
    id: 'project_2',
    name: 'Nairobi Urban Forest',
    type: 'urban_forest',
    location: 'Nairobi, Kenya',
    status: 'active',
    trees_planted: 2500,
    target_trees: 5000,
    carbon_sequestered: 62.8,
    start_date: '2024-02-01',
    end_date: '2024-11-30',
    community_leader: 'John Kamau',
    verification_status: 'pending',
    funding_goal: 30000,
    funds_raised: 18000,
    description: 'Creating urban forests in Nairobi to improve air quality and provide green spaces for residents.',
    methodology: 'VCS',
    verification_body: 'Verra',
    last_measurement: '2024-03-10',
    next_measurement: '2024-04-10'
  },
  {
    id: 'project_3',
    name: 'Mombasa Coastal Restoration',
    type: 'coastal_restoration',
    location: 'Mombasa, Kenya',
    status: 'completed',
    trees_planted: 8000,
    target_trees: 8000,
    carbon_sequestered: 200.0,
    start_date: '2023-06-01',
    end_date: '2024-02-29',
    community_leader: 'Amina Hassan',
    verification_status: 'verified',
    funding_goal: 40000,
    funds_raised: 40000,
    description: 'Coastal restoration project to protect against sea level rise and restore marine ecosystems.',
    methodology: 'Blue Carbon',
    verification_body: 'Plan Vivo',
    last_measurement: '2024-02-15',
    next_measurement: null
  }
]

export default function ProjectsPage() {
  const [projects] = useState(mockProjects)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getVerificationColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getProjectTypeIcon = (type: string) => {
    switch (type) {
      case 'mangrove_restoration':
        return <TreePine className="w-5 h-5 text-green-600" />
      case 'urban_forest':
        return <TreePine className="w-5 h-5 text-blue-600" />
      case 'coastal_restoration':
        return <TreePine className="w-5 h-5 text-teal-600" />
      default:
        return <TreePine className="w-5 h-5 text-gray-600" />
    }
  }

  const getProjectTypeLabel = (type: string) => {
    switch (type) {
      case 'mangrove_restoration':
        return 'Mangrove Restoration'
      case 'urban_forest':
        return 'Urban Forest'
      case 'coastal_restoration':
        return 'Coastal Restoration'
      default:
        return 'Environmental Project'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userRole="community" />
      
      <div className="container mx-auto px-4 py-8 lg:ml-64">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Environmental Projects</h1>
          <p className="text-gray-600">Track and manage environmental restoration projects across Africa</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TreePine className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Projects</p>
                  <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Trees Planted</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(projects.reduce((sum, project) => sum + project.trees_planted, 0))}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Carbon Sequestered</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(projects.reduce((sum, project) => sum + project.carbon_sequestered, 0))} tCO₂
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Community Leaders</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {new Set(projects.map(p => p.community_leader)).size}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getProjectTypeIcon(project.type)}
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <p className="text-sm text-gray-600">{getProjectTypeLabel(project.type)}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(project.status)}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </Badge>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>Started {new Date(project.start_date).toLocaleDateString()}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>Led by {project.community_leader}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">
                      {Math.round((project.trees_planted / project.target_trees) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-carbon-600 h-2 rounded-full"
                      style={{ width: `${(project.trees_planted / project.target_trees) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{formatNumber(project.trees_planted)} planted</span>
                    <span>{formatNumber(project.target_trees)} target</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Carbon</p>
                    <p className="font-semibold text-gray-900">{project.carbon_sequestered} tCO₂</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Funding</p>
                    <p className="font-semibold text-gray-900">
                      {formatCurrency(project.funds_raised)} / {formatCurrency(project.funding_goal)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <Badge className={getVerificationColor(project.verification_status)}>
                    {project.verification_status.charAt(0).toUpperCase() + project.verification_status.slice(1)}
                  </Badge>
                  <span className="text-xs text-gray-500">{project.methodology}</span>
                </div>

                <div className="space-y-2">
                  <Button className="w-full" variant="outline">
                    View Details
                  </Button>
                  {project.status === 'active' && (
                    <Button className="w-full carbon-gradient text-white">
                      Submit Measurement
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}