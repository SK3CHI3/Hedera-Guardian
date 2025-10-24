'use client'

import { useState } from 'react'
import { DatabaseService, TreeMeasurement } from '@/lib/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Leaf, 
  MapPin, 
  Calendar, 
  BarChart3,
  CheckCircle,
  XCircle,
  Edit,
  Save
} from 'lucide-react'

interface MeasurementModalProps {
  measurement: TreeMeasurement & { 
    projects: { name: string; project_type: string }
    profiles: { full_name: string }
  }
  isOpen: boolean
  onClose: () => void
  onUpdate: () => void
  userRole: string
}

export default function MeasurementModal({ measurement, isOpen, onClose, onUpdate, userRole }: MeasurementModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    height: measurement.height || 0,
    diameter: measurement.diameter || 0,
    canopy_cover: measurement.canopy_cover || 0,
    health_status: measurement.health_status,
    carbon_sequestered: measurement.carbon_sequestered,
    notes: measurement.notes || ''
  })

  const handleVerify = async (approved: boolean) => {
    try {
      setLoading(true)
      // In a real app, this would update the measurement verification status
      console.log('Verifying measurement:', measurement.id, approved)
      onUpdate()
      onClose()
    } catch (error) {
      console.error('Failed to verify measurement:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setLoading(true)
      // In a real app, this would update the measurement
      console.log('Saving measurement:', measurement.id, formData)
      onUpdate()
      setIsEditing(false)
    } catch (error) {
      console.error('Failed to save measurement:', error)
    } finally {
      setLoading(false)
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

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800'
      case 'good': return 'bg-blue-100 text-blue-800'
      case 'fair': return 'bg-yellow-100 text-yellow-800'
      case 'poor': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Leaf className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-semibold text-gray-900">
                Tree {measurement.tree_id} - {measurement.projects.name}
              </h3>
              <Badge className={getVerificationColor(measurement.verification_status)}>
                {measurement.verification_status}
              </Badge>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <XCircle className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="p-6 max-h-96 overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Measurement Details */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Measurement Data</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Height (meters)</label>
                          <input
                            type="number"
                            step="0.1"
                            value={formData.height}
                            onChange={(e) => setFormData({...formData, height: parseFloat(e.target.value)})}
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Diameter (meters)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={formData.diameter}
                            onChange={(e) => setFormData({...formData, diameter: parseFloat(e.target.value)})}
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Canopy Cover (m²)</label>
                          <input
                            type="number"
                            step="0.1"
                            value={formData.canopy_cover}
                            onChange={(e) => setFormData({...formData, canopy_cover: parseFloat(e.target.value)})}
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Health Status</label>
                          <select
                            value={formData.health_status}
                            onChange={(e) => setFormData({...formData, health_status: e.target.value as any})}
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500"
                          >
                            <option value="excellent">Excellent</option>
                            <option value="good">Good</option>
                            <option value="fair">Fair</option>
                            <option value="poor">Poor</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Carbon Sequestered (kg)</label>
                          <input
                            type="number"
                            step="0.1"
                            value={formData.carbon_sequestered}
                            onChange={(e) => setFormData({...formData, carbon_sequestered: parseFloat(e.target.value)})}
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Notes</label>
                          <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({...formData, notes: e.target.value})}
                            rows={3}
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm text-gray-500">Height</div>
                            <div className="font-semibold">{measurement.height}m</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Diameter</div>
                            <div className="font-semibold">{measurement.diameter}m</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm text-gray-500">Canopy Cover</div>
                            <div className="font-semibold">{measurement.canopy_cover}m²</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Health Status</div>
                            <Badge className={getHealthColor(measurement.health_status)}>
                              {measurement.health_status}
                            </Badge>
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Carbon Sequestered</div>
                          <div className="font-semibold">{measurement.carbon_sequestered}kg</div>
                        </div>
                        {measurement.notes && (
                          <div>
                            <div className="text-sm text-gray-500">Notes</div>
                            <div className="text-sm text-gray-700">{measurement.notes}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Project Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Project Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-500">Project</div>
                      <div className="font-semibold">{measurement.projects.name}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Type</div>
                      <div className="font-semibold capitalize">{measurement.projects.project_type.replace('_', ' ')}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Measured By</div>
                      <div className="font-semibold">{measurement.profiles.full_name}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Date</div>
                      <div className="font-semibold">{new Date(measurement.measurement_date).toLocaleDateString()}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                {userRole === 'ngo' && measurement.verification_status === 'pending' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Verification Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        className="w-full" 
                        onClick={() => handleVerify(true)}
                        disabled={loading}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Verify Measurement
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => handleVerify(false)}
                        disabled={loading}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject Measurement
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {userRole === 'community' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Measurement Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {isEditing ? (
                        <Button 
                          className="w-full" 
                          onClick={handleSave}
                          disabled={loading}
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Save Changes
                        </Button>
                      ) : (
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => setIsEditing(true)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Measurement
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Blockchain Info */}
                {measurement.hedera_transaction_id && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Blockchain Record</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm text-gray-500">Hedera Transaction ID</div>
                      <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                        {measurement.hedera_transaction_id}
                      </div>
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

