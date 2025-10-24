'use client'

import { useEffect, useRef, useState } from 'react'

export default function AfricaMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || !mapRef.current) return

    // Dynamically import Leaflet only on client side
    import('leaflet').then((L) => {
      // Fix for default markers in Leaflet with Next.js
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      })

      // Initialize map centered on Africa
      const map = L.map(mapRef.current!).setView([0, 20], 3) // Centered on Africa, zoom level 3

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map)

      // Example project locations in Africa
      const projects = [
        { lat: -1.286389, lng: 36.817223, name: 'Kenya Reforestation', type: 'tree-planting' },
        { lat: 14.497401, lng: -14.452362, name: 'Senegal Mangrove', type: 'mangrove-restoration' },
        { lat: -29.000000, lng: 24.000000, name: 'South Africa Conservation', type: 'forest-conservation' },
        { lat: 9.081999, lng: 8.675277, name: 'Nigeria Carbon Farming', type: 'carbon-farming' },
        { lat: -6.369028, lng: 34.888822, name: 'Tanzania Tree Planting', type: 'tree-planting' },
        { lat: 12.639232, lng: -8.002884, name: 'Mali Agroforestry', type: 'carbon-farming' },
      ]

      projects.forEach(project => {
        let markerColor = '#22c55e' // Default green for tree planting

        switch (project.type) {
          case 'mangrove-restoration':
            markerColor = '#0ea5e9' // Blue
            break
          case 'forest-conservation':
            markerColor = '#8b5cf6' // Purple
            break
          case 'carbon-farming':
            markerColor = '#f59e0b' // Orange
            break
        }

        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `<div style="background-color: ${markerColor}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 0 3px rgba(0,0,0,0.2);"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        })

        L.marker([project.lat, project.lng], { icon: customIcon })
          .addTo(map)
          .bindPopup(`<b>${project.name}</b><br/>Type: ${project.type.replace('-', ' ')}`)
      })
    })
  }, [isClient])

  if (!isClient) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-gray-500">Loading map...</div>
      </div>
    )
  }

  return <div ref={mapRef} className="w-full h-full" />
}