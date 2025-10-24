'use client'

import { useState, useEffect } from 'react'
import { DatabaseService, Project } from '@/lib/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Leaf, 
  MapPin, 
  Calendar, 
  BarChart3,
  Save,
  X
} from 'lucide-react'

interface SubmitMeasurementModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function SubmitMeasurementModal({ isOpen, onClose, onSuccess }: SubmitMeasurementModalProps) {
  const [loading, setLoading] = useState(false)
  const [projects, setProjects] = useState<Project[]>([])
  const [formData, setFormData] = useState({
    project_id: '',
    measurement_date: new Date().toISOString().split('T')[0],
    height: '',
    diameter: '',
    canopy_cover: '',
    health_status: 'excellent' as 'excellent' | 'good' | 'fair' | 'poor',
    coordinates: { lat: '', lng: '' },
    notes: ''
  })
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (isOpen) {
      loadProjects()
    }
  }, [isOpen])

  const loadProjects = async () => {
    try {
      const data = await DatabaseService.getProjects()
      setProjects(data)
    } catch (error) {
      console.error('Failed to load projects:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Validate form data
      if (!formData.project_id) {
        throw new Error('Please select a project')
      }
      if (!formData.height || !formData.diameter) {
        throw new Error('Please provide height and diameter measurements')
      }

      // Calculate carbon sequestered (simplified calculation)
      const height = parseFloat(formData.height)
      const diameter = parseFloat(formData.diameter)
      const canopyCover = parseFloat(formData.canopy_cover) || 0
      
      // Simple carbon sequestration calculation
      const carbonSequestered = (height * diameter * canopyCover * 0.1) || 0

      // Create measurement data
      const measurementData = {
        project_id: formData.project_id,
        measurement_date: formData.measurement_date,
        height: height,
        diameter: diameter,
        canopy_cover: canopyCover,
        health_status: formData.health_status,
        carbon_sequestered: carbonSequestered,
        measured_by: 'test-user-id', // In real app, get from auth context
        coordinates: {
          lat: parseFloat(formData.coordinates.lat) || 0,
          lng: parseFloat(formData.coordinates.lng) || 0
        },
        notes: formData.notes
      }

      console.log('Submitting measurement:', measurementData)

      // Submit to database
      const result = await DatabaseService.createTreeMeasurement(measurementData)
      
      if (result) {
        setSuccess(true)
        setTimeout(() => {
          onSuccess()
          onClose()
          setSuccess(false)
        }, 2000)
      } else {
        throw new Error('Failed to create measurement')
      }

    } catch (error) {
      console.error('Failed to submit measurement:', error)
      setError(error instanceof Error ? error.message : 'Failed to submit measurement')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleCoordinateChange = (field: 'lat' | 'lng', value: string) => {
    setFormData(prev => ({
      ...prev,
      coordinates: {
        ...prev.coordinates,
        [field]: value
      }
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-carbon-100 rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-carbon-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Submit Tree Measurement</h3>
              <p className="text-sm text-gray-600">Record tree growth and environmental data</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 max-h-96 overflow-y-auto">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
              Measurement submitted successfully! It will be verified by our NGO partners.
            </div>
          )}

          <div className="space-y-6">
            {/* Project Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Project *
              </label>
              <select
                value={formData.project_id}
                onChange={(e) => handleChange('project_id', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                required
              >
                <option value="">Choose a project...</option>
                {projects.map(project => (
                  <option key={project.id} value={project.id}>
                    {project.name} ({project.project_type.replace('_', ' ')})
                  </option>
                ))}
              </select>
            </div>

            {/* Measurement Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Measurement Date *
              </label>
              <input
                type="date"
                value={formData.measurement_date}
                onChange={(e) => handleChange('measurement_date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                required
              />
            </div>

            {/* Measurement Data */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tree Height (meters) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.height}
                  onChange={(e) => handleChange('height', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                  placeholder="e.g., 2.5"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tree Diameter (meters) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.diameter}
                  onChange={(e) => handleChange('diameter', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                  placeholder="e.g., 0.15"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Canopy Cover (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.canopy_cover}
                  onChange={(e) => handleChange('canopy_cover', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                  placeholder="e.g., 75"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Health Status
                </label>
                <select
                  value={formData.health_status}
                  onChange={(e) => handleChange('health_status', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                >
                  <option value="excellent">Excellent</option>
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                  <option value="poor">Poor</option>
                </select>
              </div>
            </div>

            {/* Coordinates */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GPS Coordinates
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    type="number"
                    step="0.000001"
                    value={formData.coordinates.lat}
                    onChange={(e) => handleCoordinateChange('lat', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                    placeholder="Latitude (e.g., -1.2921)"
                  />
                  <p className="text-xs text-gray-500 mt-1">Latitude</p>
                </div>
                <div>
                  <input
                    type="number"
                    step="0.000001"
                    value={formData.coordinates.lng}
                    onChange={(e) => handleCoordinateChange('lng', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                    placeholder="Longitude (e.g., 36.8219)"
                  />
                  <p className="text-xs text-gray-500 mt-1">Longitude</p>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                rows={3}
                placeholder="Any additional observations about the trees or environment..."
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {loading ? 'Submitting...' : 'Submit Measurement'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

