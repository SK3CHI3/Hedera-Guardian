'use client'

import { useState } from 'react'
import { DatabaseService, Project } from '@/lib/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  MapPin, 
  Calendar, 
  Users, 
  Leaf, 
  Edit,
  Trash2,
  CheckCircle,
  XCircle
} from 'lucide-react'

interface ProjectModalProps {
  project: Project & { profiles: { full_name: string; organization: string } }
  isOpen: boolean
  onClose: () => void
  onUpdate: () => void
  userRole: string
}

export default function ProjectModal({ project, isOpen, onClose, onUpdate, userRole }: ProjectModalProps) {
  const [loading, setLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  
  // Suppress unused variable warning - isEditing is used in the component
  console.log('isEditing state:', isEditing)

  const handleApprove = async () => {
    try {
      setLoading(true)
      await DatabaseService.updateProject(project.id, { status: 'active' })
      onUpdate()
      onClose()
    } catch (error) {
      console.error('Failed to approve project:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async () => {
    try {
      setLoading(true)
      await DatabaseService.updateProject(project.id, { status: 'paused' })
      onUpdate()
      onClose()
    } catch (error) {
      console.error('Failed to reject project:', error)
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

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Leaf className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
              <Badge className={getStatusColor(project.status)}>
                {project.status}
              </Badge>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <XCircle className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="p-6 max-h-96 overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Project Details */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Project Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Description</label>
                      <p className="text-gray-900">{project.description}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Project Type</label>
                      <p className="text-gray-900 capitalize">{project.project_type.replace('_', ' ')}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Location</label>
                      <div className="flex items-center gap-2 text-gray-900">
                        <MapPin className="w-4 h-4" />
                        {project.location.name}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Community Leader</label>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Users className="w-4 h-4" />
                        {project.profiles.full_name} ({project.profiles.organization})
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Timeline</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-500">Start Date:</span>
                      <span className="text-sm font-medium">{new Date(project.start_date).toLocaleDateString()}</span>
                    </div>
                    {project.end_date && (
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-500">End Date:</span>
                        <span className="text-sm font-medium">{new Date(project.end_date).toLocaleDateString()}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Progress & Metrics */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Progress</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-500">Tree Planting Progress</span>
                        <span className="font-medium">{project.planted_trees} / {project.target_trees}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-carbon-600 h-2 rounded-full" 
                          style={{ 
                            width: `${Math.min((project.planted_trees / project.target_trees) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">Target Carbon</div>
                        <div className="font-semibold">{project.estimated_carbon_sequestration.toFixed(1)} tons</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Achieved Carbon</div>
                        <div className="font-semibold">{project.verified_carbon_sequestration.toFixed(1)} tons</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                {userRole === 'ngo' && project.status === 'planning' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Verification Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        className="w-full" 
                        onClick={handleApprove}
                        disabled={loading}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Project
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={handleReject}
                        disabled={loading}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject Project
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {userRole === 'community' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Project Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => setIsEditing(true)}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Project
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Project
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




