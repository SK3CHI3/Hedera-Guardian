'use client'

import { useState, useEffect } from 'react'
import { DatabaseService, TreeMeasurement } from '@/lib/database'

type TreeMeasurementWithProject = TreeMeasurement & { 
  projects: { name: string; project_type: string }
  profiles: { full_name: string }
}
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import MeasurementModal from '@/components/modals/MeasurementModal'
import SubmitMeasurementModal from '@/components/modals/SubmitMeasurementModal'
import { 
  Plus,
  Search,
  Filter,
  Leaf,
  Edit,
  Eye,
  Calendar,
  BarChart3
} from 'lucide-react'

export default function CommunityMeasurementsPage() {
  const [measurements, setMeasurements] = useState<TreeMeasurementWithProject[]>([])
  const [selectedMeasurement, setSelectedMeasurement] = useState<TreeMeasurementWithProject | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    loadMeasurements()
  }, [])

  const loadMeasurements = async () => {
    try {
      setLoading(true)
      const data = await DatabaseService.getMeasurements()
      // Filter for user's projects
      const userMeasurements = data.filter(m => 
        m.profiles?.full_name === 'Test User' // In real app, filter by current user
      )
      setMeasurements(userMeasurements as TreeMeasurementWithProject[])
    } catch (error) {
      console.error('Failed to load measurements:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMeasurementClick = (measurement: TreeMeasurementWithProject) => {
    setSelectedMeasurement(measurement)
    setIsModalOpen(true)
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

  const filteredMeasurements = measurements.filter(measurement => {
    const matchesSearch = measurement.tree_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          measurement.projects?.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || measurement.verification_status === filterStatus
    return matchesSearch && matchesFilter
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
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
              <h1 className="text-2xl font-bold text-gray-900">Tree Measurements</h1>
              <p className="text-gray-600">Submit and manage tree growth data</p>
            </div>
            <Button 
              className="flex items-center gap-2"
              onClick={() => setIsSubmitModalOpen(true)}
            >
              <Plus className="w-4 h-4" />
              Submit Measurement
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:ml-64">
        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search measurements..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-carbon-500"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="verified">Verified</option>
                  <option value="rejected">Rejected</option>
                </select>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Measurements List */}
        <div className="space-y-4">
          {filteredMeasurements.map((measurement) => (
            <Card key={measurement.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleMeasurementClick(measurement)}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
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
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-500">Height</div>
                    <div className="font-semibold">{measurement.height}m</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Diameter</div>
                    <div className="font-semibold">{measurement.diameter}m</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Health Status</div>
                    <Badge className={getHealthColor(measurement.health_status)}>
                      {measurement.health_status}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Carbon Sequestered</div>
                    <div className="font-semibold">{measurement.carbon_sequestered}kg</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(measurement.measurement_date).toLocaleDateString()}
                    </div>
                    {measurement.hedera_transaction_id && (
                      <div className="flex items-center gap-1">
                        <BarChart3 className="w-4 h-4" />
                        Blockchain Verified
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    {measurement.verification_status === 'pending' && (
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    )}
                  </div>
                </div>

                {measurement.notes && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">Notes</div>
                    <div className="text-sm text-gray-700">{measurement.notes}</div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMeasurements.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Leaf className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No measurements found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Submit your first tree measurement'
                }
              </p>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Submit Measurement
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Stats Summary */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">{measurements.length}</div>
              <div className="text-sm text-gray-500">Total Measurements</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {measurements.filter(m => m.verification_status === 'verified').length}
              </div>
              <div className="text-sm text-gray-500">Verified</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {measurements.filter(m => m.verification_status === 'pending').length}
              </div>
              <div className="text-sm text-gray-500">Pending</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">
                {measurements.reduce((sum, m) => sum + m.carbon_sequestered, 0).toFixed(1)}kg
              </div>
              <div className="text-sm text-gray-500">Total Carbon</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Measurement Modal */}
      {selectedMeasurement && (
        <MeasurementModal
          measurement={selectedMeasurement}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onUpdate={loadMeasurements}
          userRole="community"
        />
      )}

      {/* Submit Measurement Modal */}
      <SubmitMeasurementModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onSuccess={() => {
          loadMeasurements()
          setIsSubmitModalOpen(false)
        }}
      />
    </div>
  )
}
