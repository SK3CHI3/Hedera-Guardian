'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, TreePine, Waves } from 'lucide-react'

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false })

interface Project {
  id: string
  name: string
  type: 'tree_planting' | 'mangrove_restoration'
  location: {
    lat: number
    lng: number
    address: string
  }
  status: 'planning' | 'active' | 'completed' | 'paused'
  trees_planted: number
  target_trees: number
  carbon_sequestered: number
}

interface MapViewProps {
  projects: Project[]
  center?: [number, number]
  zoom?: number
}

export default function MapView({ 
  projects, 
  center = [-1.2921, 36.8219], // Default to Nairobi, Kenya
  zoom = 6 
}: MapViewProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <Card className="h-96">
        <CardContent className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-carbon-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading map...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getProjectIcon = (type: string) => {
    return type === 'mangrove_restoration' ? '🌊' : '🌳'
  }

  const getProjectColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#22c55e'
      case 'completed':
        return '#3b82f6'
      case 'paused':
        return '#ef4444'
      default:
        return '#f59e0b'
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Project Locations
          </CardTitle>
          <CardDescription>
            Interactive map showing all tree planting and mangrove restoration projects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer
              center={center}
              zoom={zoom}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {projects.map((project) => (
                <Marker
                  key={project.id}
                  position={[project.location.lat, project.location.lng]}
                >
                  <Popup>
                    <div className="p-2 min-w-[200px]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">
                          {getProjectIcon(project.type)}
                        </span>
                        <h3 className="font-semibold text-sm">{project.name}</h3>
                      </div>
                      
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-1">
                          <span className="font-medium">Type:</span>
                          <span className="capitalize">
                            {project.type.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <span className="font-medium">Status:</span>
                          <span 
                            className="px-2 py-1 rounded text-xs"
                            style={{ 
                              backgroundColor: getProjectColor(project.status) + '20',
                              color: getProjectColor(project.status)
                            }}
                          >
                            {project.status}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <TreePine className="w-3 h-3" />
                          <span>{project.trees_planted} / {project.target_trees} trees</span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Waves className="w-3 h-3" />
                          <span>{project.carbon_sequestered.toFixed(1)} tonnes CO₂</span>
                        </div>
                        
                        <div className="pt-2">
                          <Button size="sm" className="w-full text-xs">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </CardContent>
      </Card>
      
      {/* Project Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TreePine className="w-4 h-4 text-carbon-600" />
              <span className="font-semibold">Tree Planting</span>
            </div>
            <div className="text-2xl font-bold text-carbon-600">
              {projects.filter(p => p.type === 'tree_planting').length}
            </div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Waves className="w-4 h-4 text-mangrove-600" />
              <span className="font-semibold">Mangrove Restoration</span>
            </div>
            <div className="text-2xl font-bold text-mangrove-600">
              {projects.filter(p => p.type === 'mangrove_restoration').length}
            </div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-purple-600" />
              <span className="font-semibold">Total Impact</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">
              {projects.reduce((sum, p) => sum + p.carbon_sequestered, 0).toFixed(1)}
            </div>
            <div className="text-sm text-gray-600">Tonnes CO₂ Sequestered</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}







