'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import GuardianIndexerDashboard from '@/components/GuardianIndexerDashboard'
import ProjectsView from '@/components/ProjectsView'
import TransparencyView from '@/components/TransparencyView'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Home, BarChart3, Shield, Globe } from 'lucide-react'

export default function GuardianIndexerPage() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userRole="community" />
      {/* Header */}
      <div className="bg-white border-b border-gray-200 lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Guardian Indexer</h1>
                <p className="text-gray-600">Real-time sustainability data from Hedera Guardian</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Home
                </Button>
              </Link>
              <Link href="/transparency">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Transparency
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 lg:ml-64">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-carbon-500 text-carbon-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Overview
              </div>
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'projects'
                  ? 'border-carbon-500 text-carbon-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Projects
              </div>
            </button>
            <button
              onClick={() => setActiveTab('transparency')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'transparency'
                  ? 'border-carbon-500 text-carbon-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Transparency
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 lg:ml-64">
        {activeTab === 'overview' && <GuardianIndexerDashboard />}
        {activeTab === 'projects' && <ProjectsView />}
        {activeTab === 'transparency' && <TransparencyView />}
      </div>
    </div>
  )
}
