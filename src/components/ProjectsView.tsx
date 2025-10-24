'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  TreePine, 
  MapPin, 
  Users, 
  Calendar,
  TrendingUp,
  Shield,
  ExternalLink,
  Eye
} from 'lucide-react'
import { guardianIndexerService, type ProjectIndexData } from '@/lib/guardian-indexer'
import { formatDate, formatNumber } from '@/lib/utils'

export default function ProjectsView() {
  const [projects, setProjects] = useState<ProjectIndexData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      setLoading(true)
      const indexerData = await guardianIndexerService.getIndexerData()
      setProjects(indexerData.projects)
    } catch (err) {
      setError('Failed to load projects data')
      console.error('Error loading projects:', err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'planning':
        return 'bg-yellow-100 text-yellow-800'
      case 'paused':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    return type === 'mangrove_restoration' ? '🌊' : '🌳'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-carbon-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading projects...</p>
        </div>
      </div>
    )
  }

  if (error || projects.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">{error || 'No projects found'}</p>
        <Button onClick={loadProjects}>Retry</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Active Projects</h2>
        <p className="text-gray-600">Real-time project data from Guardian Indexer</p>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{getTypeIcon(project.type)}</span>
                  <div>
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <CardDescription className="capitalize">
                      {project.type.replace('_', ' ')} Project
                    </CardDescription>
                  </div>
                </div>
                <Badge className={getStatusColor(project.status)}>
                  {project.status}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Location */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{project.location.address}, {project.location.country}</span>
              </div>

              {/* Community Leader */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>{project.community.leader_name}</span>
                <span className="text-gray-400">•</span>
                <span>{project.community.organization}</span>
              </div>

              {/* Timeline */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Started {formatDate(project.timeline.start_date)}</span>
                {project.timeline.end_date && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span>Ends {formatDate(project.timeline.end_date)}</span>
                  </>
                )}
              </div>

              {/* Progress Metrics */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-sm text-gray-600">
                    {project.metrics.progress_percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-carbon-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(project.metrics.progress_percentage, 100)}%` }}
                  />
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">
                    {formatNumber(project.metrics.trees_planted)}
                  </div>
                  <div className="text-xs text-green-600">Trees Planted</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">
                    {project.metrics.carbon_sequestered.toFixed(1)}t
                  </div>
                  <div className="text-xs text-blue-600">CO₂ Sequestered</div>
                </div>
              </div>

              {/* Verification Status */}
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-600">Verified</span>
                </div>
                <Button variant="ghost" size="sm" className="text-carbon-600 hover:text-carbon-700">
                  <Eye className="w-4 h-4 mr-1" />
                  View Details
                </Button>
              </div>

              {/* Blockchain Proof */}
              {project.verification.hedera_transaction_id && (
                <div className="pt-2 border-t">
                  <a
                    href={`https://hashscan.io/testnet/transaction/${project.verification.hedera_transaction_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-carbon-600 hover:text-carbon-700"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View on Hedera
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Project Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-carbon-600">{projects.length}</div>
              <div className="text-sm text-gray-600">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {formatNumber(projects.reduce((sum, p) => sum + p.metrics.trees_planted, 0))}
              </div>
              <div className="text-sm text-gray-600">Total Trees</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {projects.reduce((sum, p) => sum + p.metrics.carbon_sequestered, 0).toFixed(1)}t
              </div>
              <div className="text-sm text-gray-600">CO₂ Sequestered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {new Set(projects.map(p => p.location.country)).size}
              </div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

